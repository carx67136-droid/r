const promo = document.querySelector(".promo");

setInterval(() => {

promo.scrollBy({
left:315,
behavior:"smooth"
});

if(
promo.scrollLeft + promo.clientWidth >=
promo.scrollWidth - 5
){
promo.scrollTo({
left:0,
behavior:"smooth"
});
}

},3000);

document.querySelectorAll(".item").forEach(item=>{

item.addEventListener("click",()=>{

item.style.transform="scale(.95)";

setTimeout(()=>{
item.style.transform="scale(1)";
},150);

});

});