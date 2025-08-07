const togglebtn = document.getElementById("#togglebtn");
const menuItems = document.getElementById("#menuItems");

togglebtn.addEventListener("click", () => {
  menuItems.classList.toggle("block");
});
