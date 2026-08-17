document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       MOBILE NAVIGATION
    ===================================================== */

    const menuButton = document.getElementById("mobileMenuBtn");
    const mobileNav = document.getElementById("mobileNav");

    if (menuButton && mobileNav) {

        menuButton.addEventListener("click", () => {

            mobileNav.classList.toggle("open");

            menuButton.classList.toggle("active");

        });


        mobileNav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                mobileNav.classList.remove("open");

                menuButton.classList.remove("active");

            });

        });

    }


    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

    const revealElements =
        document.querySelectorAll(".reveal");


    if ("IntersectionObserver" in window) {

        const observer =
            new IntersectionObserver(
                (entries, obs) => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add("active");

                            obs.unobserve(entry.target);

                        }

                    });

                },
                {
                    threshold: 0.12
                }
            );


        revealElements.forEach(element => {

            observer.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("active");

        });

    }


    /* =====================================================
       CART COUNT
    ===================================================== */

    const cartCount =
        document.querySelector(".cart-count");


    function updateCartCount() {

        let cart = [];

        try {

            cart =
                JSON.parse(
                    localStorage.getItem("cart")
                ) || [];

        } catch (error) {

            cart = [];

        }


        const totalItems =
            cart.reduce(
                (total, item) => {

                    return total +
                        Number(item.quantity || 1);

                },
                0
            );


        if (cartCount) {

            cartCount.textContent =
                totalItems;

            if (totalItems > 0) {

                cartCount.classList.add("visible");

            } else {

                cartCount.classList.remove("visible");

            }

        }

    }


    updateCartCount();


    window.addEventListener(
        "storage",
        updateCartCount
    );


    /* =====================================================
       COMPLAINT FORM
    ===================================================== */

    const complaintForm =
        document.getElementById("complaintForm");

    const formMessage =
        document.getElementById("formMessage");


    if (complaintForm) {

        complaintForm.addEventListener(
            "submit",
            (event) => {

                event.preventDefault();


                const name =
                    document.getElementById(
                        "customerName"
                    ).value.trim();

                const email =
                    document.getElementById(
                        "customerEmail"
                    ).value.trim();

                const complaint =
                    document.getElementById(
                        "complaint"
                    ).value.trim();


                if (
                    !name ||
                    !email ||
                    !complaint
                ) {

                    formMessage.textContent =
                        "Please fill in all fields.";

                    formMessage.style.color =
                        "#ED741C";

                    return;

                }


                /*
                    حاليا النموذج Front-End فقط.

                    لاحقا بنقدر نربطه:
                    - PHP
                    - Database
                    - Telegram Bot
                    - Email
                    - API
                */


                formMessage.textContent =
                    "Your complaint has been received. Thank you.";

                formMessage.style.color =
                    "#4FA3D8";


                complaintForm.reset();


                setTimeout(() => {

                    formMessage.textContent = "";

                }, 5000);

            }
        );

    }

});