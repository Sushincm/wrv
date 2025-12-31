const menuHamburg = document.getElementById("mobtoggleIcon");
const menuMain = document.querySelector(".mob-menu-main");
const menucloseIcon = document.getElementById("menucloseIcon");

document.addEventListener("DOMContentLoaded", () => {
  const menuHamburg = document.getElementById("mobtoggleIcon");
  const menuMain = document.querySelector(".mob-menu-main");
  const menucloseIcon = document.getElementById("menucloseIcon");

  menuHamburg.addEventListener("click", () => {
    menuMain.classList.add("active");
  });

  menucloseIcon.addEventListener("click", () => {
    menuMain.classList.remove("active");
  });
});

// Handle each tab and back button
const tabs = document.querySelectorAll(".menu-nav-tabs");
const contents = document.querySelectorAll(".menu-nav-content");

tabs.forEach((tab, index) => {
  const relatedContent = contents[index];

  tab.addEventListener("click", () => {
    relatedContent.classList.add("active");
  });

  const backBtn = relatedContent.querySelector(".back-button-icon");
  backBtn.addEventListener("click", () => {
    relatedContent.classList.remove("active");
  });
});
