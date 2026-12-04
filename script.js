const header = document.getElementById("header");
const hero = document.querySelector(".hero");
if (header && hero) {

    window.addEventListener("scroll",()=>{

        if(window.scrollY > hero.offsetHeight - 100){

            header.classList.add("sticky");

        }else{

            header.classList.remove("sticky");

        }

    });

}
const menuToggle = document.querySelector(".menu-toggle");
const navLinksList = document.querySelector("nav ul");
const menuOverlay = document.createElement("div");
menuOverlay.classList.add("menu-overlay");
document.body.appendChild(menuOverlay);
function closeMenu(){
    navLinksList.classList.remove("active");
    menuOverlay.classList.remove("active");
    const icon = menuToggle.querySelector("i");
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
}
function openMenu(){
    navLinksList.classList.add("active");
    menuOverlay.classList.add("active");
    const icon = menuToggle.querySelector("i");
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");
}
if (menuToggle && navLinksList) {
    menuToggle.addEventListener("click", () => {
        if (navLinksList.classList.contains("active")) {
            closeMenu();
        } else {
            openMenu();
        }
    });
    menuOverlay.addEventListener("click", closeMenu);
    navLinksList.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });
}
const hiddenElements = document.querySelectorAll(".hidden");
const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

hiddenElements.forEach(el=>observer.observe(el));
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topBtn.style.display="block";

    }else{

        topBtn.style.display="none";

    }

});

topBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});
/*=========================
PRELOADER
==========================*/
window.addEventListener("load", () => {

    const loader = document.getElementById("preloader");

    if (loader) {

        setTimeout(() => {

            loader.style.opacity = "0";

            loader.style.visibility = "hidden";

        }, 2800);

    }

});

// ================= SHARE ARTICLE =================

const pageURL = encodeURIComponent(window.location.href);
const pageTitle = encodeURIComponent(document.title);

const facebook = document.querySelector(".facebook-share");
const twitter = document.querySelector(".twitter-share");
const linkedin = document.querySelector(".linkedin-share");
const whatsapp = document.querySelector(".whatsapp-share");

if (facebook) {

    facebook.href =
        `https://www.facebook.com/sharer/sharer.php?u=${pageURL}`;

}

if (twitter) {

    twitter.href =
        `https://twitter.com/intent/tweet?url=${pageURL}&text=${pageTitle}`;

}

if (linkedin) {

    linkedin.href =
        `https://www.linkedin.com/sharing/share-offsite/?url=${pageURL}`;

}

if (whatsapp) {

    whatsapp.href =
        `https://wa.me/?text=${pageTitle}%20${pageURL}`;

}
emailjs.init({ publicKey: "do7UHyDjs7ZVcBzGi" });

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const form = this;
    const button = form.querySelector("button[type='submit']");
    const originalText = button.textContent;

    button.disabled = true;
    button.textContent = "Sending...";

    emailjs.sendForm("service_as4e655", "template_5lu689a", form)
        .then(() => {
            alert("Message sent successfully!");
            form.reset();
        })
        .catch((error) => {
            alert("Something went wrong. Please try again.");
            console.error(error);
        })
      .finally(() => {
    button.disabled = false;
    button.textContent = originalText;
});  
});