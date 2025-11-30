document.addEventListener("DOMContentLoaded", () => {
    const menuIcon = document.getElementById("menu-icon");
    const sideMenu = document.getElementById("sideMenu");
    const btfechar = document.getElementById("fechar")
  
    menuIcon.addEventListener("click", () => {
      sideMenu.classList.toggle("open");
    });
    btfechar.addEventListener("click", () => {
        sideMenu.classList.toggle("open");
      });

  });
  