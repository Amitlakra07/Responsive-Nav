window.addEventListener("resize", () => {
    addRequiredClass();
})


function addRequiredClass() {
    if (window.innerWidth < 860) {
        document.body.classList.add("mobile");
    } else {
        document.body.classList.remove("mobile");
    }
}

window.onload = addRequiredClass;




const hamburger = document.querySelector(".hamburger");
const mobileNav = document.querySelector(".nav-list");

const crossSpan = document.querySelectorAll(".hamburger span");
let isActive = false;

hamburger.addEventListener("click", () => {
    mobileNav.classList.toggle("open");

    if (!isActive) {
        crossSpan[0].style.transform = "rotate(45deg)";
        crossSpan[1].style.opacity = "0";
        crossSpan[2].style.transform = "rotate(-45deg)";
        isActive = true;
    } else {
        crossSpan[0].style.transform = "rotate(0deg)";
        crossSpan[1].style.opacity = "1";
        crossSpan[2].style.transform = "rotate(0deg)";
        isActive = false;
    }
});


const themeChangerBtn = document.querySelector(".btn");
themeChangerBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
})