/* ==========================================================================
   D.E.T — Developing Engineering Technology
   Shared Navigation & Interactive Scripts
   ========================================================================== */

function toggleMenu() {
  const menu = document.getElementById("menu");
  if (menu) {
    menu.classList.toggle("active");
  }
}

document.addEventListener("DOMContentLoaded", function () {
  // Highlight current page link in navigation
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach(function (link) {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  // Automatically set absolute redirect URL for FormSubmit _next field when hosted
  const nextInput = document.querySelector('input[name="_next"]');
  if (nextInput && window.location.protocol.startsWith("http")) {
    const baseUrl = window.location.href.substring(0, window.location.href.lastIndexOf("/") + 1);
    nextInput.value = baseUrl + "thankyou.html";
  }

  // Thank-You Page 10-Second Countdown Redirect
  const countdownEl = document.getElementById("countdown");
  if (countdownEl) {
    let seconds = 10;
    const timer = setInterval(function () {
      seconds--;
      countdownEl.textContent = seconds;
      if (seconds <= 0) {
        clearInterval(timer);
        window.location.href = "index.html";
      }
    }, 1000);
  }
});
