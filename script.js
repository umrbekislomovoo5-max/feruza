
const typed = new Typed(".typing", {
    strings: [
        "Teacher",
        "Data Analyst",
        "Problem Solver",
        "Creative Learner"
    ],

    typeSpeed: 100,
    backSpeed: 60,
    loop: true
});


// AOS Animation

AOS.init({
    duration: 1200,
});
const cursor = document.querySelector(".cursor");
const dot = document.querySelector(".cursor-dot");

document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

    dot.style.left = e.clientX + "px";
    dot.style.top = e.clientY + "px";
});
