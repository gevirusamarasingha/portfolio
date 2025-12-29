window.onload = function () {
  const bars = document.querySelectorAll(".bar div");
  bars.forEach(bar => {
    bar.style.width = bar.getAttribute("data-width");
  });
};

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("message").innerText =
    "Message sent successfully!";
});
