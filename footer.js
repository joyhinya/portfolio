/* ==========================================================
   footer.js — fills in the current year.
   ========================================================== */

// A "default export": each file can have ONE. When importing it,
// you can name it whatever you like (no curly braces needed).
export default function setYear(element) {
  element.textContent = new Date().getFullYear();
}