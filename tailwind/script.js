function openNav() {
  const menu = document.getElementById("mobile-menu");
  const btn = document.getElementById("burger-btn");
  
  menu.classList.remove("hidden");
  menu.style.display = "block"; 
  menu.style.overflowX = "hidden";

  const transitionStyle = "all 0.7s cubic-bezier(0.22, 1, 0.36, 1)";
  menu.style.transition = transitionStyle;
  btn.style.transition = transitionStyle;

  requestAnimationFrame(() => {
    menu.style.width = "100vw";
    btn.style.marginRight = "100vw";
  });
}

function closeNav() {
  const menu = document.getElementById("mobile-menu");
  const btn = document.getElementById("burger-btn");

  menu.style.width = "0px";
  btn.style.marginRight = "0px";

  setTimeout(() => {
    menu.classList.add("hidden");
    menu.style.display = "";
  }, 700);
}