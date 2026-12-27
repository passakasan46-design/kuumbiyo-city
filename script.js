/* =================================
   KUUMBIYO CITY RP - JAVASCRIPT
================================= */

// =================================
// SERVER CONFIGURATION
// =================================

const SERVER_IP = "YOUR-SERVER-IP:PORT";

const DISCORD_INVITE = "https://discord.gg/9cFuMnszCZ";


// =================================
// LOADING SCREEN
// =================================

window.addEventListener("load", () => {

    setTimeout(() => {

        const loader = document.getElementById("loader");

        loader.classList.add("done");

    }, 1500);

});


// =================================
// NAVBAR SCROLL EFFECT
// =================================

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 30) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


// =================================
// MOBILE MENU
// =================================

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("open");

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

    });

});


// =================================
// SERVER IP CONNECTION
// =================================

const serverIPElement = document.getElementById("serverIP");

serverIPElement.textContent = SERVER_IP;


// =================================
// COPY SERVER IP
// =================================

const copyBtn = document.getElementById("copyBtn");

const copyMessage = document.getElementById("copyMessage");

copyBtn.addEventListener("click", async () => {

    if (SERVER_IP.startsWith("YOUR-")) {

        copyMessage.textContent =
            "PLEASE ADD YOUR REAL SERVER IP FIRST!";

        return;

    }

    try {

        await navigator.clipboard.writeText(SERVER_IP);

        copyBtn.textContent = "COPIED ✓";

        copyMessage.textContent =
            "SERVER ADDRESS COPIED SUCCESSFULLY!";

        setTimeout(() => {

            copyBtn.textContent = "COPY IP ↗";

        }, 2000);

    } catch (error) {

        copyMessage.textContent =
            "COPY FAILED. PLEASE COPY MANUALLY.";

    }

});


// =================================
// DISCORD CONNECTION
// =================================

const discordLink = document.getElementById("discordLink");

discordLink.href = DISCORD_INVITE;


// =================================
// SCROLL REVEAL ANIMATION
// =================================

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);

document.querySelectorAll(".reveal").forEach(element => {

    observer.observe(element);

});


// =================================
// BACK TO TOP BUTTON
// =================================

const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backTop.classList.add("show");

    } else {

        backTop.classList.remove("show");

    }

});

backTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// =================================
// AUTOMATIC COPYRIGHT YEAR
// =================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// =================================
// KUUMBIYO CITY RP INITIALIZED
// =================================

console.log(
    "%c KUUMBIYO CITY RP ",
    "background:#e33136;color:white;font-size:20px;font-weight:bold;padding:10px;"
);

console.log("Welcome to KUUMBIYO CITY RP!");