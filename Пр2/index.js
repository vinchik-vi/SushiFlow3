let buttons = document.querySelectorAll(".add");
let cartCountEl = document.getElementById("cart-count");
let cartCount = 0;

buttons.forEach(function(button){
  button.addEventListener("click", function(){
    cartCount++;
    cartCountEl.textContent = cartCount;

    button.style.transform = "scale(1.2)";
    setTimeout(()=>{button.style.transform="scale(1)";}, 150);
  });
});
document.getElementById("contact-form").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Спасибо! Ваше сообщение отправлено.");
  this.reset();
});