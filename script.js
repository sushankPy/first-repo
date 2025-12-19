// Simple alert for contact form
document.querySelector("#contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Thank you for contacting 17 Beans Café! ☕ We'll get back to you soon.");
  this.reset();
});
