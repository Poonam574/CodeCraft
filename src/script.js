function login() {
  const username = document.getElementById("username").value;
  if (username.trim() === "") {
    alert("Please enter a username.");
    return;
  }

  document.getElementById("login-page").style.display = "none";
  document.getElementById("profile-page").style.display = "block";

  document.getElementById("display-username").innerText = username;
  document.getElementById("display-name").innerText = "Welcome, "  + "!";
}
document.addEventListener("DOMContentLoaded", function () {
    const toggleBtn = document.getElementById("social-toggle-btn");
    const socialLinks = document.getElementById("social-links");

    toggleBtn.addEventListener("click", function () {
        socialLinks.classList.toggle("hidden");
        toggleBtn.textContent = socialLinks.classList.contains("hidden")
            ? "Social Links"
            : "Hide Links";
    });
});
document.addEventListener("DOMContentLoaded", function () {
    const contactBtn = document.getElementById("contact-toggle-btn");
    const contactInfo = document.getElementById("contact-info");

    contactBtn.addEventListener("click", function () {
        contactInfo.classList.toggle("hidden");
        contactBtn.textContent = contactInfo.classList.contains("hidden")
            ? "Contact Me"
            : "Hide Contact";
    });
});


