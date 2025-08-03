document.getElementById("rippleArea").addEventListener("click", function (e) {
  const ripple = document.createElement("span");
  ripple.className = "ripple";

  const rect = this.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  ripple.style.width = ripple.style.height = "100px";
  ripple.style.marginLeft = "-50px";
  ripple.style.marginTop = "-50px";

  this.appendChild(ripple);

  setTimeout(() => ripple.remove(), 800); // アニメーション後に削除
});
