let form = document.querySelector(".booking-form");

if(form){
  form.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Столик успешно забронирован!");
    form.reset();
  });
}