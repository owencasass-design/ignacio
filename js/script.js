
document.addEventListener("DOMContentLoaded", () => {
  const menuIcon = document.getElementById("menu-icon");
  const menu = document.getElementById("menu");
  const closeMenu = document.getElementById("close-menu");

 
  if (menuIcon && menu && closeMenu) {
    
    menuIcon.addEventListener("click", () => {
      menu.classList.add("active");
      menuIcon.classList.add("open");
      document.body.style.overflow = "hidden"; 
    });

 
    closeMenu.addEventListener("click", () => {
      menu.classList.remove("active");
      menuIcon.classList.remove("open");
      document.body.style.overflow = "auto";
    });

   
    const menuLinks = menu.querySelectorAll("a");
    menuLinks.forEach(link => {
      link.addEventListener("click", () => {
        menu.classList.remove("active");
        menuIcon.classList.remove("open");
        document.body.style.overflow = "auto";
      });
    });
  }

  
  const bgVideo = document.getElementById("bg-video");
  if (bgVideo) {
    bgVideo.addEventListener("ended", () => {
      bgVideo.currentTime = 0;
      bgVideo.play();
    });
  }

  
  const sections = document.querySelectorAll("section, footer");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.1 });

  sections.forEach(section => observer.observe(section));
});



    function toggleMenu(id) {
      const menu = document.getElementById(id);
      menu.classList.toggle('active');
    }
  