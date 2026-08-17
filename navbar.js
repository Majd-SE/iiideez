document.addEventListener("DOMContentLoaded", () => {

    /* =========================================================
       MOBILE NAVIGATION
    ========================================================= */

    const menuBtn = document.getElementById("mobileMenuBtn");
    const mobileNav = document.getElementById("mobileNav");

    if (!menuBtn || !mobileNav) return;


    /* =========================================================
       OPEN / CLOSE MENU
    ========================================================= */

    menuBtn.addEventListener("click", () => {

        const isOpen = mobileNav.classList.toggle("open");

        menuBtn.classList.toggle("active", isOpen);

        menuBtn.setAttribute(
            "aria-expanded",
            isOpen ? "true" : "false"
        );

    });


    /* =========================================================
       CLOSE MENU WHEN CLICKING A LINK
    ========================================================= */

    const mobileLinks = mobileNav.querySelectorAll("a");

    mobileLinks.forEach(link => {

        link.addEventListener("click", () => {

            mobileNav.classList.remove("open");

            menuBtn.classList.remove("active");

            menuBtn.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });


    /* =========================================================
       CLOSE MENU WHEN CLICKING OUTSIDE
    ========================================================= */

    document.addEventListener("click", (event) => {

        const clickedInsideNavbar =
            menuBtn.contains(event.target) ||
            mobileNav.contains(event.target);

        if (!clickedInsideNavbar) {

            mobileNav.classList.remove("open");

            menuBtn.classList.remove("active");

            menuBtn.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });


    /* =========================================================
       CLOSE MENU WITH ESC
    ========================================================= */

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            mobileNav.classList.remove("open");

            menuBtn.classList.remove("active");

            menuBtn.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });


    /* =========================================================
       CLOSE MOBILE MENU WHEN RESIZING TO DESKTOP
    ========================================================= */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 640) {

            mobileNav.classList.remove("open");

            menuBtn.classList.remove("active");

            menuBtn.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

});