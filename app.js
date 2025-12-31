import {
  auth,
  createUserWithEmailAndPassword,
  googleProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "./firebase-config.js";

// State Management
let currentUser = null;
let plantsData = [];
let desiredRoute = null;

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
  initializeSwiper();
  loadPlants();
  setupRouting();
  setupAuthListeners();
  setupEventListeners();
});

// Initialize Swiper
function initializeSwiper() {
  const swiper = new Swiper(".hero-swiper", {
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
}

// Load Plants from JSON
async function loadPlants() {
  try {
    const response = await fetch("plants.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    plantsData = await response.json();
    console.log("Plants loaded:", plantsData.length);
    displayPlants(plantsData);
  } catch (error) {
    console.error("Error loading plants:", error);
    showToast("Error loading plants data", "error");
  }
}

// Display Plants
function displayPlants(plants) {
  console.log("displayPlants called with", plants.length, "plants");
  const plantsGrid = document.getElementById("plants-grid");
  if (!plantsGrid) {
    console.error("❌ Plants grid element not found!");
    return;
  }
  console.log("✓ Plants grid found, clearing and adding plants...");
  plantsGrid.innerHTML = "";

  plants.forEach((plant, index) => {
    console.log(
      `[${index + 1}/${plants.length}] Loading plant:`,
      plant.plantName,
      "Image URL:",
      plant.image
    );
    const plantCard = document.createElement("div");
    plantCard.className = "card bg-base-100 shadow-xl plant-card";

    // Create figure and image elements
    const figure = document.createElement("figure");
    const img = document.createElement("img");

    // Set image source and attributes (same format as working test image)
    img.src = plant.image;
    img.alt = plant.plantName;
    img.className = "w-full h-64 object-cover";
    img.loading = "lazy";

    // Add inline styles to ensure visibility (matching test image)
    img.style.display = "block";
    img.style.width = "100%";
    img.style.objectFit = "cover";

    figure.appendChild(img);

    // Create card body
    const cardBody = document.createElement("div");
    cardBody.className = "card-body";
    cardBody.innerHTML = `
      <h2 class="card-title">${plant.plantName}</h2>
      <p class="text-sm text-gray-600">${plant.category} • ${
      plant.careLevel
    } Care</p>
      <div class="flex items-center gap-2">
        <div class="rating rating-sm">
          ${generateStars(plant.rating)}
        </div>
        <span class="text-sm">${plant.rating}</span>
      </div>
      <div class="card-actions justify-between items-center mt-4">
        <span class="text-2xl font-bold text-green-600">$${plant.price}</span>
        <button class="btn btn-primary btn-sm view-details-btn" data-plant-id="${
          plant.plantId
        }">View Details</button>
      </div>
    `;

    plantCard.appendChild(figure);
    plantCard.appendChild(cardBody);
    plantsGrid.appendChild(plantCard);
  });

  // Add event listeners to view details buttons
  document.querySelectorAll(".view-details-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const plantId = parseInt(e.target.dataset.plantId);
      navigateToPlantDetails(plantId);
    });
  });
}

// Generate Star Rating
function generateStars(rating) {
  let stars = "";
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  for (let i = 0; i < fullStars; i++) {
    stars +=
      '<input type="radio" class="mask mask-star-2 bg-yellow-400" checked disabled />';
  }
  if (hasHalfStar) {
    stars +=
      '<input type="radio" class="mask mask-star-2 bg-yellow-400" checked disabled />';
  }
  const emptyStars = 5 - Math.ceil(rating);
  for (let i = 0; i < emptyStars; i++) {
    stars +=
      '<input type="radio" class="mask mask-star-2 bg-gray-300" disabled />';
  }
  return stars;
}

// Setup Routing
function setupRouting() {
  // Handle hash changes
  window.addEventListener("hashchange", handleRoute);
  handleRoute();

  // Handle navbar links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const hash = link.getAttribute("href");
      if (hash === "#home" || hash === "#plants") {
        window.location.hash = "home";
      } else {
        window.location.hash = hash.substring(1);
      }
    });
  });
}

// Handle Route
function handleRoute() {
  const hash = window.location.hash.substring(1) || "home";
  hideAllPages();

  if (hash === "home" || hash === "plants") {
    showPage("home-page");
    if (hash === "plants") {
      setTimeout(() => {
        document
          .getElementById("plants-section")
          .scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  } else if (hash === "login") {
    showPage("login-page");
  } else if (hash === "signup") {
    showPage("signup-page");
  } else if (hash === "plant-details") {
    const plantId = getPlantIdFromStorage();
    if (plantId) {
      if (currentUser) {
        showPlantDetails(plantId);
      } else {
        desiredRoute = { page: "plant-details", plantId };
        showPage("login-page");
        showToast("Please login to view plant details", "info");
      }
    } else {
      showPage("home-page");
    }
  } else if (hash === "profile") {
    if (currentUser) {
      showPage("profile-page");
      loadProfile();
    } else {
      desiredRoute = { page: "profile" };
      showPage("login-page");
      showToast("Please login to view your profile", "info");
    }
  } else if (hash === "forgot-password") {
    showPage("login-page");
    setTimeout(() => handleForgotPassword(), 100);
  } else {
    showPage("home-page");
  }
}

// Show/Hide Pages
function showPage(pageId) {
  document.getElementById(pageId).classList.remove("hidden");
}

function hideAllPages() {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.add("hidden");
  });
}

// Setup Auth Listeners
function setupAuthListeners() {
  onAuthStateChanged(auth, (user) => {
    currentUser = user;
    updateUI(user);

    // Navigate to desired route after login
    if (user && desiredRoute) {
      if (desiredRoute.page === "plant-details") {
        navigateToPlantDetails(desiredRoute.plantId);
      } else if (desiredRoute.page === "profile") {
        window.location.hash = "profile";
      }
      desiredRoute = null;
    }
  });
}

// Update UI based on auth state
function updateUI(user) {
  const authButtons = document.getElementById("auth-buttons");
  const userMenu = document.getElementById("user-menu");
  const profileLink = document.getElementById("profile-link");

  if (user) {
    authButtons.classList.add("hidden");
    userMenu.classList.remove("hidden");
    profileLink.classList.remove("hidden");

    const userAvatar = document.getElementById("user-avatar");
    const userName = document.getElementById("user-name");

    userAvatar.src =
      user.photoURL || "https://via.placeholder.com/150?text=User";
    userName.textContent = user.displayName || "User";
  } else {
    authButtons.classList.remove("hidden");
    userMenu.classList.add("hidden");
    profileLink.classList.add("hidden");
  }
}

// Setup Event Listeners
function setupEventListeners() {
  // Login Form
  document.getElementById("login-form").addEventListener("submit", handleLogin);

  // Signup Form
  document
    .getElementById("signup-form")
    .addEventListener("submit", handleSignup);

  // Google Login
  document
    .getElementById("google-login-btn")
    .addEventListener("click", handleGoogleLogin);
  document
    .getElementById("google-signup-btn")
    .addEventListener("click", handleGoogleLogin);

  // Logout
  document.getElementById("logout-btn").addEventListener("click", handleLogout);

  // Update Profile
  document
    .getElementById("update-profile-form")
    .addEventListener("submit", handleUpdateProfile);

  // Password Toggle
  document
    .getElementById("toggle-login-password")
    .addEventListener("click", () => {
      togglePassword("login-password", "login-eye-icon");
    });

  document
    .getElementById("toggle-signup-password")
    .addEventListener("click", () => {
      togglePassword("signup-password", "signup-eye-icon");
    });

  // Password Validation
  document
    .getElementById("signup-password")
    .addEventListener("input", validatePassword);
}

// Handle Login
async function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;
  const errorDiv = document.getElementById("login-error");

  errorDiv.classList.add("hidden");

  try {
    await signInWithEmailAndPassword(auth, email, password);
    showToast("Login successful!", "success");
    window.location.hash = desiredRoute ? desiredRoute.page : "home";
  } catch (error) {
    errorDiv.textContent = getErrorMessage(error.code);
    errorDiv.classList.remove("hidden");
    showToast("Login failed. Please check your credentials.", "error");
  }
}

// Handle Signup
async function handleSignup(e) {
  e.preventDefault();
  const name = document.getElementById("signup-name").value;
  const email = document.getElementById("signup-email").value;
  const photoURL = document.getElementById("signup-photo").value;
  const password = document.getElementById("signup-password").value;
  const errorDiv = document.getElementById("signup-error");

  errorDiv.classList.add("hidden");

  // Validate password
  if (!isPasswordValid(password)) {
    errorDiv.textContent = "Password does not meet requirements";
    errorDiv.classList.remove("hidden");
    return;
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    // Update profile with name and photo
    if (name || photoURL) {
      await updateProfile(user, {
        displayName: name,
        photoURL: photoURL || null,
      });
    }

    showToast("Registration successful!", "success");
    window.location.hash = "home";
  } catch (error) {
    errorDiv.textContent = getErrorMessage(error.code);
    errorDiv.classList.remove("hidden");
    showToast("Registration failed. Please try again.", "error");
  }
}

// Handle Google Login
async function handleGoogleLogin() {
  try {
    await signInWithPopup(auth, googleProvider);
    showToast("Login successful!", "success");
    window.location.hash = desiredRoute ? desiredRoute.page : "home";
  } catch (error) {
    showToast("Google login failed. Please try again.", "error");
    console.error("Google login error:", error);
  }
}

// Handle Logout
async function handleLogout(e) {
  e.preventDefault();
  try {
    await signOut(auth);
    showToast("Logged out successfully", "success");
    window.location.hash = "home";
  } catch (error) {
    showToast("Logout failed", "error");
  }
}

// Handle Update Profile
async function handleUpdateProfile(e) {
  e.preventDefault();
  const name = document.getElementById("update-name").value;
  const photoURL = document.getElementById("update-photo").value;

  try {
    await updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photoURL || null,
    });
    showToast("Profile updated successfully!", "success");
    loadProfile();
  } catch (error) {
    showToast("Failed to update profile", "error");
  }
}

// Load Profile
function loadProfile() {
  if (currentUser) {
    document.getElementById("profile-name").textContent =
      currentUser.displayName || "No Name";
    document.getElementById("profile-email").textContent = currentUser.email;
    document.getElementById("profile-photo").src =
      currentUser.photoURL || "https://via.placeholder.com/150?text=User";
    document.getElementById("update-name").value =
      currentUser.displayName || "";
    document.getElementById("update-photo").value = currentUser.photoURL || "";
  }
}

// Handle Forgot Password
function handleForgotPassword() {
  const email = prompt("Enter your email address:");
  if (email) {
    sendPasswordResetEmail(auth, email)
      .then(() => {
        showToast("Password reset email sent! Check your inbox.", "success");
        window.location.hash = "login";
      })
      .catch((error) => {
        showToast(getErrorMessage(error.code), "error");
      });
  }
}

// Navigate to Plant Details
function navigateToPlantDetails(plantId) {
  if (currentUser) {
    sessionStorage.setItem("selectedPlantId", plantId);
    window.location.hash = "plant-details";
  } else {
    desiredRoute = { page: "plant-details", plantId };
    window.location.hash = "login";
  }
}

// Get Plant ID from Storage
function getPlantIdFromStorage() {
  return parseInt(sessionStorage.getItem("selectedPlantId"));
}

// Show Plant Details
function showPlantDetails(plantId) {
  const plant = plantsData.find((p) => p.plantId === plantId);
  if (!plant) {
    showToast("Plant not found", "error");
    window.location.hash = "home";
    return;
  }

  const detailsContent = document.getElementById("plant-details-content");
  detailsContent.innerHTML = `
        <div class="card lg:card-side bg-base-100 shadow-xl">
            <figure class="lg:w-1/2">
                <img src="${plant.image}" alt="${
    plant.plantName
  }" class="w-full h-96 lg:h-full object-cover" loading="lazy" onerror="console.error('Image failed to load:', '${
    plant.plantName
  }'); this.src='https://via.placeholder.com/600x400/cccccc/666666?text=${encodeURIComponent(
    plant.plantName
  )}'" />
            </figure>
            <div class="card-body lg:w-1/2">
                <h2 class="card-title text-3xl">${plant.plantName}</h2>
                <p class="text-gray-600">${plant.category} • ${
    plant.careLevel
  } Care</p>
                <div class="flex items-center gap-2 mb-4">
                    <div class="rating">
                        ${generateStars(plant.rating)}
                    </div>
                    <span class="text-lg font-semibold">${plant.rating}</span>
                </div>
                <p class="text-gray-700 mb-4">${plant.description}</p>
                <div class="grid grid-cols-2 gap-4 mb-4">
                    <div>
                        <p class="text-sm text-gray-600">Price</p>
                        <p class="text-2xl font-bold text-green-600">$${
                          plant.price
                        }</p>
                    </div>
                    <div>
                        <p class="text-sm text-gray-600">Stock Available</p>
                        <p class="text-xl font-semibold">${
                          plant.availableStock
                        }</p>
                    </div>
                </div>
                <div class="mb-4">
                    <p class="text-sm text-gray-600">Provider</p>
                    <p class="font-semibold">${plant.providerName}</p>
                </div>
                <div class="divider"></div>
                <h3 class="text-xl font-bold mb-4">Book Consultation</h3>
                <form id="consultation-form">
                    <div class="form-control mb-4">
                        <label class="label">
                            <span class="label-text">Name</span>
                        </label>
                        <input type="text" id="consultation-name" class="input input-bordered" required />
                    </div>
                    <div class="form-control mb-4">
                        <label class="label">
                            <span class="label-text">Email</span>
                        </label>
                        <input type="email" id="consultation-email" class="input input-bordered" required />
                    </div>
                    <div class="form-control">
                        <button type="submit" class="btn btn-primary">Book Now</button>
                    </div>
                </form>
            </div>
        </div>
    `;

  // Add event listener to consultation form
  document
    .getElementById("consultation-form")
    .addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("consultation-name").value;
      const email = document.getElementById("consultation-email").value;

      showToast(
        "Consultation booked successfully! We will contact you soon.",
        "success"
      );
      document.getElementById("consultation-form").reset();
    });

  showPage("plant-details-page");
}

// Password Validation
function validatePassword() {
  const password = document.getElementById("signup-password").value;
  const uppercase = /[A-Z]/.test(password);
  const lowercase = /[a-z]/.test(password);
  const length = password.length >= 6;

  document.getElementById("req-uppercase").className = uppercase
    ? "text-green-600"
    : "text-gray-400";
  document.getElementById("req-lowercase").className = lowercase
    ? "text-green-600"
    : "text-gray-400";
  document.getElementById("req-length").className = length
    ? "text-green-600"
    : "text-gray-400";
}

// Check if Password is Valid
function isPasswordValid(password) {
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasLength = password.length >= 6;
  return hasUppercase && hasLowercase && hasLength;
}

// Toggle Password Visibility
function togglePassword(inputId, iconId) {
  const input = document.getElementById(inputId);
  const icon = document.getElementById(iconId);

  if (input.type === "password") {
    input.type = "text";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  } else {
    input.type = "password";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  }
}

// Get Error Message
function getErrorMessage(errorCode) {
  const errorMessages = {
    "auth/user-not-found": "No account found with this email.",
    "auth/wrong-password": "Incorrect password.",
    "auth/email-already-in-use": "This email is already registered.",
    "auth/weak-password": "Password is too weak.",
    "auth/invalid-email": "Invalid email address.",
    "auth/network-request-failed":
      "Network error. Please check your connection.",
    "auth/too-many-requests": "Too many attempts. Please try again later.",
  };
  return errorMessages[errorCode] || "An error occurred. Please try again.";
}

// Show Toast
function showToast(message, type = "info") {
  const toastContainer = document.getElementById("toast-container");
  const toast = document.createElement("div");

  const bgColor =
    {
      success: "alert-success",
      error: "alert-error",
      info: "alert-info",
      warning: "alert-warning",
    }[type] || "alert-info";

  toast.className = `alert ${bgColor} shadow-lg`;
  toast.innerHTML = `
        <span>${message}</span>
        <button class="btn btn-sm btn-ghost" onclick="this.parentElement.remove()">✕</button>
    `;

  toastContainer.appendChild(toast);

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (toast.parentElement) {
      toast.remove();
    }
  }, 5000);
}
