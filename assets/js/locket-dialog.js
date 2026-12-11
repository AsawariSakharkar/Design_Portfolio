(function () {
  "use strict";

  var trigger = document.querySelector(".hero-locket");
  var dialog = document.getElementById("locket-dialog");
  document.addEventListener("contextmenu", function (event) {
    if (event.target.closest(".hero-locket img")) event.preventDefault();
  });
  document.addEventListener("dragstart", function (event) {
    if (event.target.closest(".hero-locket img")) event.preventDefault();
  });
  if (!trigger || !dialog || typeof dialog.showModal !== "function") return;

  var frame = dialog.querySelector(".locket-dialog-frame");
  if (!frame) return;

  var closeButton = dialog.querySelector(".locket-dialog-close");
  trigger.addEventListener("click", function () {
    dialog.showModal();
    document.documentElement.classList.add("locket-dialog-open");
    frame.src = frame.dataset.src;
  });

  closeButton.addEventListener("click", function () {
    dialog.close();
  });

  dialog.addEventListener("close", function () {
    document.documentElement.classList.remove("locket-dialog-open");
    frame.removeAttribute("src");
  });

  dialog.addEventListener("cancel", function (event) {
    event.preventDefault();
    dialog.close();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && dialog.open) {
      event.preventDefault();
      dialog.close();
    }
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });
})();
