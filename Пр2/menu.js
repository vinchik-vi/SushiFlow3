function filterMenu(category){
  let cards = document.querySelectorAll(".card");
  let buttons = document.querySelectorAll(".filters button");

  buttons.forEach(btn=>btn.classList.remove("active"));

  event.target.classList.add("active");

  cards.forEach(card=>{
    if(category === "all" || card.dataset.category === category){
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

function sortMenu(type){
  let grid = document.getElementById("menu-grid");
  let cards = Array.from(grid.children);

  cards.sort((a,b)=>{
    let aPrice = +a.dataset.price;
    let bPrice = +b.dataset.price;

    if(type === "low") return aPrice - bPrice;
    if(type === "high") return bPrice - aPrice;
    return 0;
  });

  cards.forEach(card=>grid.appendChild(card));
}
let slider = document.querySelector(".grid");

if(slider){
  slider.addEventListener("wheel", (e)=>{
    e.preventDefault();
    slider.scrollLeft += e.deltaY;
  });
}
function scrollMenu(value){
  document.querySelector(".grid").scrollLeft += value;
}