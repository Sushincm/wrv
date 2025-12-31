const starsR = document.getElementById("starsContainer");
const nextBtn = document.getElementById("nextBtn");
const expContent = document.getElementById("experienceRate");

starsR.addEventListener("click", (e) => {
  if (e.target.tagName === "I") {
    nextBtn.removeAttribute("disabled");
  }
});
nextBtn.addEventListener("click", () => {
  starsR.remove();
  nextBtn.remove();
  expContent.classList.add("activeex");
});


// const catSec = document.querySelector(".category-section");

// catSec.remove();
