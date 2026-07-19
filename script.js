/* =========================================
   NOVAX PREMIUM WEBSITE JAVASCRIPT
   PART 3
========================================= */



/* =========================================
   PRELOADER
========================================= */


window.addEventListener("load",()=>{


    const loader =
    document.getElementById("preloader");


    if(loader){

        setTimeout(()=>{

            loader.style.opacity="0";

            setTimeout(()=>{

                loader.style.display="none";

            },500);


        },1000);

    }


});








/* =========================================
   NAVBAR SCROLL EFFECT
========================================= */


const header =
document.querySelector(".header");



window.addEventListener("scroll",()=>{


    if(window.scrollY > 50){

        header?.classList.add("scrolled");

    }

    else{

        header?.classList.remove("scrolled");

    }


});









/* =========================================
   MOBILE MENU
========================================= */


const menuBtn =
document.querySelector(".menu-btn");


const mobileMenu =
document.querySelector(".mobile-menu");



menuBtn?.addEventListener("click",()=>{


    mobileMenu.classList.toggle("active");


    menuBtn.classList.toggle("open");


});





document.querySelectorAll(".mobile-menu a")
.forEach(link=>{


    link.addEventListener("click",()=>{


        mobileMenu.classList.remove("active");


    });


});









/* =========================================
   DARK / LIGHT MODE
========================================= */


const themeBtn =
document.querySelector(".theme-btn");


themeBtn?.addEventListener("click",()=>{


    document.body.classList.toggle(
        "light-mode"
    );


    const icon =
    themeBtn.querySelector("i");


    if(
        document.body.classList.contains(
            "light-mode"
        )
    ){

        icon.className =
        "fa-solid fa-moon";

    }

    else{

        icon.className =
        "fa-solid fa-sun";

    }


});









/* =========================================
   SCROLL REVEAL ANIMATION
========================================= */


const revealElements =
document.querySelectorAll(
".reveal,.reveal-left,.reveal-right"
);



function revealOnScroll(){


    revealElements.forEach(element=>{


        const top =
        element.getBoundingClientRect()
        .top;


        const windowHeight =
        window.innerHeight;



        if(top < windowHeight - 100){

            element.classList.add(
                "active"
            );

        }


    });


}



window.addEventListener(
"scroll",
revealOnScroll
);


revealOnScroll();









/* =========================================
   COUNTER ANIMATION
========================================= */


const counters =
document.querySelectorAll(".counter");



let counterStarted=false;



function startCounter(){


    if(counterStarted)
    return;



    const section =
    document.querySelector(".team-stats");



    if(!section)
    return;



    const position =
    section.getBoundingClientRect()
    .top;



    if(position <
    window.innerHeight){


        counterStarted=true;



        counters.forEach(counter=>{


            let target =
            +counter.dataset.target;


            let count=0;


            let speed =
            target/100;



            let update=()=>{


                count += speed;



                if(count < target){


                    counter.innerText =
                    Math.ceil(count);


                    requestAnimationFrame(
                    update
                    );


                }

                else{


                    counter.innerText =
                    target;


                }


            };


            update();


        });



    }


}



window.addEventListener(
"scroll",
startCounter
);









/* =========================================
   FAQ ACCORDION
========================================= */


const faqItems =
document.querySelectorAll(".faq-item");



faqItems.forEach(item=>{


    const question =
    item.querySelector(
    ".faq-question"
    );


    question?.addEventListener(
    "click",
    ()=>{


        faqItems.forEach(other=>{


            if(other !== item){

                other.classList.remove(
                "active"
                );

            }


        });



        item.classList.toggle(
        "active"
        );


    });


});









/* =========================================
   PORTFOLIO FILTER
========================================= */


const filterButtons =
document.querySelectorAll(
".filter-btn"
);


const portfolioCards =
document.querySelectorAll(
".portfolio-card"
);



filterButtons.forEach(btn=>{


    btn.addEventListener(
    "click",
    ()=>{


        filterButtons.forEach(b=>

            b.classList.remove(
            "active"
            )

        );


        btn.classList.add(
        "active"
        );


        let filter =
        btn.dataset.filter;



        portfolioCards.forEach(card=>{


            let category =
            card.dataset.category;



            if(
            filter==="all" ||
            category===filter
            ){


                card.style.display =
                "block";


            }

            else{


                card.style.display =
                "none";


            }


        });


    });


});









/* =========================================
   IMAGE LIGHTBOX
========================================= */


const viewButtons =
document.querySelectorAll(
".view-project"
);



const lightbox =
document.querySelector(
".portfolio-lightbox"
);



const lightboxImage =
document.querySelector(
".lightbox-image"
);



viewButtons.forEach(btn=>{


    btn.addEventListener(
    "click",
    ()=>{


        const img =
        btn.closest(
        ".portfolio-card"
        )
        .querySelector("img")
        .src;



        lightboxImage.src=img;


        lightbox.classList.add(
        "active"
        );


    });


});





document.querySelector(
".close-lightbox"
)
?.addEventListener(
"click",
()=>{


    lightbox.classList.remove(
    "active"
    );


});









/* =========================================
   TESTIMONIAL SLIDER
========================================= */


const track =
document.querySelector(
".testimonial-track"
);


const nextBtn =
document.querySelector(
".testimonial-next"
);



const prevBtn =
document.querySelector(
".testimonial-prev"
);



let slide=0;



nextBtn?.addEventListener(
"click",
()=>{


    slide++;


    if(slide>2)
    slide=0;



    track.style.transform =
    `translateX(-${slide*33.3}%)`;


});





prevBtn?.addEventListener(
"click",
()=>{


    slide--;


    if(slide<0)
    slide=2;



    track.style.transform =
    `translateX(-${slide*33.3}%)`;


});









/* =========================================
   CUSTOM CURSOR
========================================= */


const cursor =
document.querySelector(".cursor");


const cursor2 =
document.querySelector(".cursor2");



document.addEventListener(
"mousemove",
(e)=>{


    if(cursor){

        cursor.style.left =
        e.clientX+"px";


        cursor.style.top =
        e.clientY+"px";

    }



    if(cursor2){

        cursor2.style.left =
        e.clientX+"px";


        cursor2.style.top =
        e.clientY+"px";

    }


});









/* =========================================
   SMOOTH SCROLL
========================================= */


document.querySelectorAll(
'a[href^="#"]'
)
.forEach(anchor=>{


    anchor.addEventListener(
    "click",
    function(e){


        const target =
        document.querySelector(
        this.getAttribute("href")
        );



        if(target){


            e.preventDefault();


            target.scrollIntoView({

                behavior:"smooth"

            });


        }


    });


});









/* =========================================
   SCROLL TOP BUTTON
========================================= */


const scrollTop =
document.querySelector(
".scroll-top"
);



window.addEventListener(
"scroll",
()=>{


    if(window.scrollY>500){


        scrollTop?.classList.add(
        "active"
        );


    }

    else{


        scrollTop?.classList.remove(
        "active"
        );


    }


});




scrollTop?.addEventListener(
"click",
()=>{


    window.scrollTo({

        top:0,

        behavior:"smooth"

    });


});









/* =========================================
   FORM VALIDATION
========================================= */


const forms =
document.querySelectorAll(
"form"
);



forms.forEach(form=>{


    form.addEventListener(
    "submit",
    e=>{


        e.preventDefault();



        alert(
        "Thank you! Your message has been submitted."
        );



        form.reset();


    });


});









/* =========================================
   PARTICLE BACKGROUND
========================================= */


const canvas =
document.getElementById(
"particles"
);



if(canvas){


const ctx =
canvas.getContext("2d");


canvas.width =
window.innerWidth;


canvas.height =
window.innerHeight;



let particles=[];



for(let i=0;i<80;i++){


    particles.push({

        x:
        Math.random()
        *
        canvas.width,


        y:
        Math.random()
        *
        canvas.height,


        size:
        Math.random()*3,


        speedX:
        Math.random()-.5,


        speedY:
        Math.random()-.5


    });


}



function animateParticles(){


    ctx.clearRect(
    0,
    0,
    canvas.width,
    canvas.height
    );



    particles.forEach(p=>{


        ctx.beginPath();


        ctx.arc(
        p.x,
        p.y,
        p.size,
        0,
        Math.PI*2
        );


        ctx.fillStyle =
        "rgba(255,255,255,.5)";


        ctx.fill();



        p.x += p.speedX;

        p.y += p.speedY;



        if(
        p.x<0 ||
        p.x>canvas.width
        )
        p.speedX*=-1;



        if(
        p.y<0 ||
        p.y>canvas.height
        )
        p.speedY*=-1;



    });


    requestAnimationFrame(
    animateParticles
    );


}



animateParticles();


}









/* =========================================
   WINDOW RESIZE
========================================= */


window.addEventListener(
"resize",
()=>{


    if(canvas){

        canvas.width =
        window.innerWidth;


        canvas.height =
        window.innerHeight;

    }


});









/* =========================================
   SCRIPT COMPLETE
========================================= */