document.addEventListener("DOMContentLoaded", () => {
  var sidebar = document.querySelector(".sidebar");
  var filterBtn = document.querySelector(".filter-mob");
  var closeBtn = document.querySelector(".close-btn-sidebar");

  if (sidebar && filterBtn && closeBtn) {
    filterBtn.addEventListener("click", () => {
      sidebar.classList.add("active");
    });

    closeBtn.addEventListener("click", () => {
      sidebar.classList.remove("active");
    });
  }
});
