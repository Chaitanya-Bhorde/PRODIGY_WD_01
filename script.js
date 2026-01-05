 const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll("#navbar a");
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - navbar.offsetHeight;
    const sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      currentSection = section.getAttribute("id");
    }
  });

 
  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("active");
    }
  });

  
  switch (currentSection) {
    case "home":
      navbar.style.backgroundColor = "#1e90ff";   
      break;
    case "about":
      navbar.style.backgroundColor = "#28a745";  
      break;
    case "services":
      navbar.style.backgroundColor = "#ffc107";   
      break;
    case "tools":
      navbar.style.backgroundColor = "#17a2b8"; 
      break;
    case "blog":
      navbar.style.backgroundColor = "#6f42c1";   
      break;
    case "contact":
      navbar.style.backgroundColor = "#dc3545";
      break;
    default:
      navbar.style.backgroundColor = "white";
  }
});
