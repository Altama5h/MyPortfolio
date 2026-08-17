const revealElements =
    document.querySelectorAll(".reveal");


const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach((element) => {

    observer.observe(element);

});




const menuBtn =
    document.getElementById("menuBtn");

const nav =
    document.getElementById("nav");


menuBtn.addEventListener("click", () => {

    nav.classList.toggle("show");

});


/* Close menu after clicking */

const navItems =
    document.querySelectorAll("#nav a");


navItems.forEach((item) => {

    item.addEventListener("click", () => {

        nav.classList.remove("show");

    });

});




const photo =
    document.querySelector(".home-right");


document.addEventListener("mousemove", (event) => {

    if (window.innerWidth <= 850) {
        return;
    }

    const x =
        (window.innerWidth / 2 - event.clientX) / 100;

    const y =
        (window.innerHeight / 2 - event.clientY) / 100;

    photo.style.transform =
        `translate(${x}px, ${y}px)`;

});