// Simple page navigation
function navigateTo(page) {
  window.location.href = page;
}

// Error handling for iframe loading
function handleModelError() {
  alert("⚠️ Failed to load the 3D model. Please check your connection or try again later.");
}