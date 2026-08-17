document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       CART
    ===================================================== */

    let cart = JSON.parse(localStorage.getItem("iiideezCart")) || [];


    /* =====================================================
       ELEMENTS
    ===================================================== */

    const cartCount = document.querySelector(".cart-count");

    const addButtons = document.querySelectorAll(".add-to-cart");


    /* =====================================================
       SAVE CART
    ===================================================== */

    function saveCart() {
        localStorage.setItem(
            "iiideezCart",
            JSON.stringify(cart)
        );
    }


    /* =====================================================
       UPDATE CART COUNTER
    ===================================================== */

    function updateCartCounter() {

        if (!cartCount) return;

        const totalItems = cart.reduce(
            (total, product) => total + product.quantity,
            0
        );

        cartCount.textContent = totalItems;

        if (totalItems > 0) {
            cartCount.classList.add("visible");
        } else {
            cartCount.classList.remove("visible");
        }
    }


    /* =====================================================
       ADD PRODUCT
    ===================================================== */

    function addToCart(product) {

        const existingProduct = cart.find(
            item => item.id === product.id
        );


        if (existingProduct) {

            existingProduct.quantity += 1;

        } else {

            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });

        }


        saveCart();

        updateCartCounter();
    }


    /* =====================================================
       BUTTON FEEDBACK
    ===================================================== */

    function buttonFeedback(button) {

        const originalHTML = button.innerHTML;

        button.classList.add("added");

        button.innerHTML = `
            <svg viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2">
                <path d="m5 12 4 4L19 6"/>
            </svg>
        `;


        setTimeout(() => {

            button.classList.remove("added");

            button.innerHTML = originalHTML;

        }, 800);
    }


    /* =====================================================
       ADD BUTTON EVENTS
    ===================================================== */

    addButtons.forEach(button => {

        button.addEventListener("click", () => {

            const product = {

                id: button.dataset.id,

                name: button.dataset.name,

                price: Number(
                    button.dataset.price
                ),

                image: button.dataset.image

            };


            addToCart(product);

            buttonFeedback(button);

        });

    });


    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

    const revealElements =
        document.querySelectorAll(".reveal");


    if ("IntersectionObserver" in window) {

        const observer =
            new IntersectionObserver(
                (entries) => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add("active");

                            observer.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.1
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
       MAGNETIC BUTTON
       Desktop only
    ===================================================== */

    const magneticButtons =
        document.querySelectorAll(".magnetic-btn");


    magneticButtons.forEach(button => {

        button.addEventListener("mousemove", event => {

            if (window.innerWidth <= 640) return;

            const rect =
                button.getBoundingClientRect();


            const x =
                event.clientX -
                rect.left -
                rect.width / 2;


            const y =
                event.clientY -
                rect.top -
                rect.height / 2;


            button.style.transform =
                `translate(${x * 0.18}px, ${y * 0.18}px)`;

        });


        button.addEventListener("mouseleave", () => {

            button.style.transform =
                "translate(0, 0)";

        });

    });


    /* =====================================================
       INITIAL CART COUNT
    ===================================================== */

    updateCartCounter();

});