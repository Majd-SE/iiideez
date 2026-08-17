document.addEventListener("DOMContentLoaded", () => {


    /* =========================================================
       ELEMENTS
    ========================================================= */

    const cartContainer =
        document.getElementById("cart-items");

    const subtotalElement =
        document.getElementById("subtotal");

    const deliveryElement =
        document.getElementById("delivery");

    const totalElement =
        document.getElementById("total");

    const cartCountElement =
        document.querySelector(".cart-count");

    const itemsCountElement =
        document.getElementById("items-count");

    const checkoutButton =
        document.getElementById("checkout-btn");


    /* MODAL */

    const checkoutModal =
        document.getElementById("checkout-modal");

    const checkoutClose =
        document.getElementById("checkout-close");

    const confirmOrderButton =
        document.getElementById("confirm-order-btn");

    const checkoutFormWrapper =
        document.getElementById("checkout-form-wrapper");

    const checkoutSuccess =
        document.getElementById("checkout-success");

    const successCloseButton =
        document.getElementById("success-close-btn");


    /* FORM */

    const customerName =
        document.getElementById("customer-name");

    const customerPhone =
        document.getElementById("customer-phone");

    const governorate =
        document.getElementById("governorate");

    const area =
        document.getElementById("area");

    const locationDescription =
        document.getElementById("location-description");

    const orderNotes =
        document.getElementById("order-notes");


    /* PREVIEW */

    const previewItems =
        document.getElementById("preview-items");

    const previewSubtotal =
        document.getElementById("preview-subtotal");

    const previewDelivery =
        document.getElementById("preview-delivery");

    const previewTotal =
        document.getElementById("preview-total");


    /* =========================================================
       SETTINGS
    ========================================================= */

    const DELIVERY_PRICE = 2;


    /* =========================================================
       GET CART
    ========================================================= */

    function getCart() {

        try {

            return JSON.parse(
                localStorage.getItem("iiideezCart")
            ) || [];

        } catch (error) {

            return [];

        }

    }


    /* =========================================================
       SAVE CART
    ========================================================= */

    function saveCart(cart) {

        localStorage.setItem(
            "iiideezCart",
            JSON.stringify(cart)
        );

    }


    /* =========================================================
       FORMAT PRICE
    ========================================================= */

    function formatPrice(price) {

        return Number(price).toFixed(2);

    }


    /* =========================================================
       UPDATE NAV CART
    ========================================================= */

    function updateCartCounter(cart) {

        const quantity = cart.reduce(
            (total, item) =>
                total + Number(item.quantity),
            0
        );


        cartCountElement.textContent =
            quantity;


        if (quantity === 0) {

            cartCountElement.style.display =
                "none";

        } else {

            cartCountElement.style.display =
                "flex";

        }

    }


    /* =========================================================
       RENDER CART
    ========================================================= */

    function renderCart() {

        const cart = getCart();


        updateCartCounter(cart);


        const totalItems = cart.reduce(
            (total, item) =>
                total + Number(item.quantity),
            0
        );


        itemsCountElement.textContent =
            `${totalItems} ${
                totalItems === 1
                    ? "item"
                    : "items"
            }`;


        cartContainer.innerHTML = "";


        if (cart.length === 0) {

            renderEmptyCart();

            updateSummary();

            return;

        }


        cart.forEach(item => {

            const itemElement =
                createCartItem(item);

            cartContainer.appendChild(
                itemElement
            );

        });


        updateSummary();

    }


    /* =========================================================
       CREATE PRODUCT
    ========================================================= */

    function createCartItem(item) {

        const article =
            document.createElement("article");


        article.className =
            "cart-item";


        article.dataset.id =
            item.id;


        article.innerHTML = `

            <div class="item-image">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

            </div>


            <div class="item-content">

                <div>

                    <span class="item-code">
                        ${item.code || "IIIDEEZ PRODUCT"}
                    </span>

                    <h3>
                        ${item.name}
                    </h3>

                    <p class="item-description">
                        ${item.description || ""}
                    </p>

                </div>


                <div class="item-bottom">

                    <div class="quantity">

                        <button
                            data-action="minus"
                            aria-label="Decrease quantity"
                        >
                            −
                        </button>

                        <input
                            type="text"
                            value="${item.quantity}"
                            readonly
                        >

                        <button
                            data-action="plus"
                            aria-label="Increase quantity"
                        >
                            +
                        </button>

                    </div>


                    <button
                        class="remove-btn"
                        data-action="delete"
                        aria-label="Remove product"
                    >

                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.7"
                        >

                            <path d="M4 7h16"/>

                            <path d="M10 11v6"/>

                            <path d="M14 11v6"/>

                            <path d="M6 7l1 13h10l1-13"/>

                            <path d="M9 7V4h6v3"/>

                        </svg>

                        <span>
                            Remove
                        </span>

                    </button>


                    <div class="item-price">

                        ${formatPrice(
                            item.price *
                            item.quantity
                        )}

                        <span>
                            JD
                        </span>

                    </div>

                </div>

            </div>

        `;


        return article;

    }


    /* =========================================================
       EMPTY CART
    ========================================================= */

    function renderEmptyCart() {

        cartContainer.innerHTML = `

            <div class="empty-cart">

                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                >

                    <circle
                        cx="9"
                        cy="20"
                        r="1.3"
                    />

                    <circle
                        cx="17"
                        cy="20"
                        r="1.3"
                    />

                    <path
                        d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H6"
                    />

                </svg>


                <h2>
                    Your cart is empty
                </h2>


                <p>
                    Looks like you haven't added anything yet.
                </p>


                <a href="index.html">
                    Browse Products
                </a>

            </div>

        `;

    }


    /* =========================================================
       CALCULATE SUBTOTAL
    ========================================================= */

    function calculateSubtotal(cart) {

        return cart.reduce(
            (total, item) => {

                return total +
                    Number(item.price) *
                    Number(item.quantity);

            },
            0
        );

    }


    /* =========================================================
       GET SELECTED DELIVERY METHOD
    ========================================================= */

    function getDeliveryMethod() {

        const selected =
            document.querySelector(
                'input[name="delivery-method"]:checked'
            );

        return selected
            ? selected.value
            : "pickup";

    }


    /* =========================================================
       GET DELIVERY PRICE
    ========================================================= */

    function getDeliveryPrice() {

        return getDeliveryMethod() === "delivery"
            ? DELIVERY_PRICE
            : 0;

    }


    /* =========================================================
       UPDATE MAIN SUMMARY
    ========================================================= */

    function updateSummary() {

        const cart = getCart();


        const subtotal =
            calculateSubtotal(cart);


        /*
            Main cart summary stays at 0 delivery
            until the customer chooses delivery
            inside checkout.
        */

        const delivery = 0;


        const total =
            subtotal + delivery;


        subtotalElement.textContent =
            `${formatPrice(subtotal)} JD`;


        deliveryElement.textContent =
            `${formatPrice(delivery)} JD`;


        totalElement.textContent =
            `${formatPrice(total)} JD`;

    }


    /* =========================================================
       CART ACTIONS
    ========================================================= */

    cartContainer.addEventListener(
        "click",
        event => {

            const button =
                event.target.closest("button");


            if (!button) return;


            const itemElement =
                button.closest(".cart-item");


            if (!itemElement) return;


            const productId =
                itemElement.dataset.id;


            const action =
                button.dataset.action;


            let cart =
                getCart();


            const itemIndex =
                cart.findIndex(
                    item =>
                        String(item.id) ===
                        String(productId)
                );


            if (itemIndex === -1) return;


            /* DELETE */

            if (action === "delete") {

                itemElement.style.opacity =
                    "0";

                itemElement.style.transform =
                    "translateX(-20px)";


                setTimeout(() => {

                    cart.splice(
                        itemIndex,
                        1
                    );

                    saveCart(cart);

                    renderCart();

                }, 220);


                return;

            }


            /* PLUS */

            if (action === "plus") {

                cart[itemIndex].quantity++;

            }


            /* MINUS */

            if (action === "minus") {

                if (
                    cart[itemIndex].quantity > 1
                ) {

                    cart[itemIndex].quantity--;

                }

            }


            saveCart(cart);

            renderCart();

        }
    );


    /* =========================================================
       OPEN CHECKOUT
    ========================================================= */

    checkoutButton.addEventListener(
        "click",
        () => {

            const cart = getCart();


            if (cart.length === 0) {

                alert(
                    "Your cart is empty."
                );

                return;

            }


            resetCheckout();


            updateCheckoutPreview();


            checkoutModal.classList.add(
                "active"
            );

            checkoutModal.setAttribute(
                "aria-hidden",
                "false"
            );

            document.body.classList.add(
                "modal-open"
            );


            setTimeout(() => {

                customerName.focus();

            }, 250);

        }
    );


    /* =========================================================
       CLOSE CHECKOUT
    ========================================================= */

    function closeCheckout() {

        checkoutModal.classList.remove(
            "active"
        );

        checkoutModal.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.classList.remove(
            "modal-open"
        );

    }


    checkoutClose.addEventListener(
        "click",
        closeCheckout
    );


    successCloseButton.addEventListener(
        "click",
        closeCheckout
    );


    checkoutModal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                checkoutModal
            ) {

                closeCheckout();

            }

        }
    );


    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                checkoutModal.classList.contains(
                    "active"
                )
            ) {

                closeCheckout();

            }

        }
    );


    /* =========================================================
       UPDATE CHECKOUT PREVIEW
    ========================================================= */

    function updateCheckoutPreview() {

        const cart = getCart();


        const subtotal =
            calculateSubtotal(cart);


        const delivery =
            getDeliveryPrice();


        const total =
            subtotal + delivery;


        previewItems.innerHTML = "";


        cart.forEach(item => {

            const itemRow =
                document.createElement("div");


            itemRow.className =
                "preview-item";


            itemRow.innerHTML = `

                <span>
                    ${item.name}
                    × ${item.quantity}
                </span>

                <span>
                    ${formatPrice(
                        Number(item.price) *
                        Number(item.quantity)
                    )} JD
                </span>

            `;


            previewItems.appendChild(
                itemRow
            );

        });


        previewSubtotal.textContent =
            `${formatPrice(subtotal)} JD`;


        previewDelivery.textContent =
            `${formatPrice(delivery)} JD`;


        previewTotal.textContent =
            `${formatPrice(total)} JD`;

    }


    /* =========================================================
       DELIVERY METHOD CHANGE
    ========================================================= */

    document
        .querySelectorAll(
            'input[name="delivery-method"]'
        )
        .forEach(radio => {

            radio.addEventListener(
                "change",
                () => {

                    updateCheckoutPreview();

                }
            );

        });


    /* =========================================================
       VALIDATION
    ========================================================= */

    function validateCheckoutForm() {

        let isValid = true;


        /* FULL NAME */

        if (
            customerName.value.trim() === ""
        ) {

            showFieldError(
                customerName
            );

            isValid = false;

        } else {

            clearFieldError(
                customerName
            );

        }


        /* PHONE */

        if (
            customerPhone.value.trim() === ""
        ) {

            showFieldError(
                customerPhone
            );

            isValid = false;

        } else {

            clearFieldError(
                customerPhone
            );

        }


        return isValid;

    }


    /* =========================================================
       SHOW ERROR
    ========================================================= */

    function showFieldError(input) {

        const group =
            input.closest(
                ".form-group"
            );


        group.classList.add(
            "has-error"
        );


        input.classList.add(
            "invalid"
        );

    }


    /* =========================================================
       CLEAR ERROR
    ========================================================= */

    function clearFieldError(input) {

        const group =
            input.closest(
                ".form-group"
            );


        group.classList.remove(
            "has-error"
        );


        input.classList.remove(
            "invalid"
        );

    }


    /* =========================================================
       CLEAR ERROR WHEN USER TYPES
    ========================================================= */

    [
        customerName,
        customerPhone
    ].forEach(input => {

        input.addEventListener(
            "input",
            () => {

                if (
                    input.value.trim() !== ""
                ) {

                    clearFieldError(
                        input
                    );

                }

            }
        );

    });


    /* =========================================================
       CONFIRM ORDER
    ========================================================= */

    confirmOrderButton.addEventListener(
        "click",
        () => {

            if (
                !validateCheckoutForm()
            ) {

                return;

            }


            const cart = getCart();


            if (cart.length === 0) {

                closeCheckout();

                alert(
                    "Your cart is empty."
                );

                return;

            }


            /*
                FRONTEND ONLY FOR NOW

                Later this object can be sent
                to PHP / API / Database / Telegram.
            */

            const orderData = {

                customer: {

                    name:
                        customerName.value.trim(),

                    phone:
                        customerPhone.value.trim()

                },

                location: {

                    governorate:
                        governorate.value,

                    area:
                        area.value.trim(),

                    description:
                        locationDescription.value.trim()

                },

                receivingMethod:
                    getDeliveryMethod(),

                notes:
                    orderNotes.value.trim(),

                items:
                    cart,

                subtotal:
                    calculateSubtotal(cart),

                delivery:
                    getDeliveryPrice(),

                total:
                    calculateSubtotal(cart) +
                    getDeliveryPrice()

            };


            /*
                You can later send orderData
                to your backend here.
            */

            console.log(
                "Order Data:",
                orderData
            );


            /* SHOW SUCCESS */

            checkoutFormWrapper.style.display =
                "none";


            checkoutSuccess.classList.add(
                "active"
            );


            /*
                We don't clear the cart yet.
                Backend integration can decide
                what should happen after successful
                order submission.
            */

        }
    );


    /* =========================================================
       RESET CHECKOUT
    ========================================================= */

    function resetCheckout() {

        checkoutFormWrapper.style.display =
            "block";


        checkoutSuccess.classList.remove(
            "active"
        );


        customerName.value = "";

        customerPhone.value = "";

        governorate.value = "";

        area.value = "";

        locationDescription.value = "";

        orderNotes.value = "";


        document
            .querySelector(
                'input[name="delivery-method"][value="pickup"]'
            )
            .checked = true;


        clearFieldError(
            customerName
        );

        clearFieldError(
            customerPhone
        );

    }


    /* =========================================================
       INITIAL LOAD
    ========================================================= */

    renderCart();

});