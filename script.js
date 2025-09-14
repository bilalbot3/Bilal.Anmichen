const items = document.querySelectorAll(".item");
let index = 0;

function showSlide(i) {
  items.forEach((item, idx) => {
    item.classList.remove("active");
    if (idx === i) item.classList.add("active");
  });
  document.querySelector(".list").style.transform = `translateX(${-i * 100}%)`;
}

document.getElementById("next").onclick = () => {
  index = (index + 1) % items.length;
  showSlide(index);
};

document.getElementById("prev").onclick = () => {
  index = (index - 1 + items.length) % items.length;
  showSlide(index);
};
