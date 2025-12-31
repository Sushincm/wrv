document.querySelectorAll(".quantity-counter").forEach((counter) => {
  const decrement = counter.querySelector(".decrement");
  const increment = counter.querySelector(".increment");
  const qtyInput = counter.querySelector(".qty-input");
  const cartPrice = counter
    .closest(".cart-bx")
    ?.querySelector(".cart-price span");

  const updatePrice = () => {
    const basePrice = 30; // change as needed
    if (cartPrice) {
      cartPrice.textContent = basePrice * parseInt(qtyInput.value);
    } else {
      console.log("New qty:", qtyInput.value);
    }
  };

  decrement.addEventListener("click", () => {
    if (
      qtyInput.value === "Quantity" ||
      isNaN(qtyInput.value) ||
      parseInt(qtyInput.value) <= 1
    ) {
      qtyInput.value = 1;
    } else {
      qtyInput.value = parseInt(qtyInput.value) - 1;
    }
    updatePrice();
  });

  increment.addEventListener("click", () => {
    if (qtyInput.value === "Quantity" || isNaN(qtyInput.value)) {
      qtyInput.value = 1;
    } else {
      qtyInput.value = parseInt(qtyInput.value) + 1;
    }
    updatePrice();
  });

  qtyInput.addEventListener("change", updatePrice);

  const deleteButton = counter.querySelector(".delete");
  deleteButton.addEventListener("click", () => {
    qtyInput.value = "1";
    updatePrice();
  });
});
