/* Puts off casual image saving: no right-click "Save image as",
   no dragging images to the desktop, no long-press "Save image" on phones.
   (It can't stop screenshots - nothing can - but it stops the easy ways.) */
(function () {
  var css = document.createElement("style");
  css.textContent =
    "img{-webkit-user-drag:none;user-drag:none;-webkit-touch-callout:none;" +
    "-webkit-user-select:none;user-select:none;}";
  document.head.appendChild(css);

  function isImage(el) {
    return el && el.tagName === "IMG";
  }
  document.addEventListener("contextmenu", function (e) {
    if (isImage(e.target)) e.preventDefault();
  });
  document.addEventListener("dragstart", function (e) {
    if (isImage(e.target)) e.preventDefault();
  });
})();