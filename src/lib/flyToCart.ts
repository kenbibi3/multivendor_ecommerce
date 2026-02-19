export const flyToCart = (imageElement: HTMLImageElement) => {
  const cart = document.getElementById("cart-icon");

  if (!cart || !imageElement) return;

  const imageRect = imageElement.getBoundingClientRect();
  const cartRect = cart.getBoundingClientRect();

  // clone image
  const clone = imageElement.cloneNode(true) as HTMLImageElement;

  clone.style.position = "fixed";
  clone.style.top = imageRect.top + "px";
  clone.style.left = imageRect.left + "px";
  clone.style.width = imageRect.width + "px";
  clone.style.height = imageRect.height + "px";
  clone.style.zIndex = "9999";
  clone.style.pointerEvents = "none";

  // glow magenta initial
  clone.style.boxShadow =
    "0 0 20px rgba(217, 70, 239, 0.7), 0 0 40px rgba(217, 70, 239, 0.5)";

  clone.style.borderRadius = "12px";

  clone.style.transition =
    "all 0.9s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease";

  document.body.appendChild(clone);

  requestAnimationFrame(() => {
    clone.style.top = cartRect.top + cartRect.height / 2 + "px";
    clone.style.left = cartRect.left + cartRect.width / 2 + "px";

    clone.style.width = "24px";
    clone.style.height = "24px";

    clone.style.opacity = "0.2";

    clone.style.transform =
      "scale(0.4) rotate(12deg)";

    // glow intensifies then fades
    clone.style.boxShadow =
      "0 0 30px rgba(217, 70, 239, 1), 0 0 60px rgba(217, 70, 239, 0.8)";
  });

  // trigger cart glow
  cart.classList.add("cart-glow");

  setTimeout(() => {
    clone.remove();
    cart.classList.remove("cart-glow");
  }, 900);
};
