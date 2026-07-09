

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
// ============================
// Animated Statistics Counter
// ============================

const counters = document.querySelectorAll(".counter");

const startCounter = (counter) => {

    const target = parseFloat(counter.getAttribute("data-target"));

    let current = 0;

    const increment = target / 100;

    const updateCounter = () => {

        if(current < target){

            current += increment;

            if(target % 1 !== 0){

                counter.innerText = current.toFixed(1);

            }else{

                counter.innerText = Math.ceil(current);

            }

            requestAnimationFrame(updateCounter);

        }else{

            if(target % 1 !== 0){

                counter.innerText = target.toFixed(1);

            }else{

                counter.innerText = target;

            }

        }

    };

    updateCounter();

};

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            startCounter(entry.target);

            observer.unobserve(entry.target);

        }

    });

},{
    threshold:0.5
});

counters.forEach(counter=>{
    observer.observe(counter);
});