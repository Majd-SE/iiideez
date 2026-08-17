document.addEventListener("DOMContentLoaded", () => {


    /* =========================================================
       MOBILE NAVIGATION
    ========================================================= */

    const menuBtn =
        document.getElementById("mobileMenuBtn");

    const mobileNav =
        document.getElementById("mobileNav");


    if (menuBtn && mobileNav) {

        menuBtn.addEventListener("click", (event) => {

            event.stopPropagation();

            const isOpen =
                mobileNav.classList.toggle("open");

            menuBtn.classList.toggle(
                "active",
                isOpen
            );

            menuBtn.setAttribute(
                "aria-expanded",
                isOpen ? "true" : "false"
            );

        });


        const mobileLinks =
            mobileNav.querySelectorAll("a");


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


        document.addEventListener("click", event => {

            const clickedInside =
                menuBtn.contains(event.target) ||
                mobileNav.contains(event.target);

            if (!clickedInside) {

                mobileNav.classList.remove("open");

                menuBtn.classList.remove("active");

                menuBtn.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });


        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                mobileNav.classList.remove("open");

                menuBtn.classList.remove("active");

                menuBtn.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });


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

    }



    /* =========================================================
       IMAGE UPLOAD
    ========================================================= */

    const imageInput =
        document.getElementById("productImage");

    const uploadBox =
        document.getElementById("uploadBox");

    const imagePreview =
        document.getElementById("imagePreview");


    if (
        imageInput &&
        uploadBox &&
        imagePreview
    ) {

        imageInput.addEventListener(
            "change",
            event => {

                const file =
                    event.target.files[0];

                if (!file) return;


                if (!file.type.startsWith("image/")) {

                    imageInput.value = "";

                    uploadBox.classList.remove(
                        "has-image"
                    );

                    return;
                }


                const reader =
                    new FileReader();


                reader.onload = e => {

                    imagePreview.src =
                        e.target.result;

                    uploadBox.classList.add(
                        "has-image"
                    );

                };


                reader.readAsDataURL(file);

            }
        );

    }



    /* =========================================================
       QUANTITY
    ========================================================= */

    const quantityInput =
        document.getElementById("quantity");

    const decreaseBtn =
        document.getElementById(
            "decreaseQuantity"
        );

    const increaseBtn =
        document.getElementById(
            "increaseQuantity"
        );


    if (
        quantityInput &&
        decreaseBtn &&
        increaseBtn
    ) {

        decreaseBtn.addEventListener(
            "click",
            () => {

                let value =
                    parseInt(
                        quantityInput.value
                    ) || 1;


                if (value > 1) {
                    value--;
                }


                quantityInput.value =
                    value;

            }
        );


        increaseBtn.addEventListener(
            "click",
            () => {

                let value =
                    parseInt(
                        quantityInput.value
                    ) || 1;


                if (value < 999) {
                    value++;
                }


                quantityInput.value =
                    value;

            }
        );


        quantityInput.addEventListener(
            "input",
            () => {

                let value =
                    parseInt(
                        quantityInput.value
                    ) || 1;


                if (value < 1) {
                    value = 1;
                }


                if (value > 999) {
                    value = 999;
                }


                quantityInput.value =
                    value;

            }
        );

    }



    /* =========================================================
       CUSTOM PRODUCT USE DROPDOWN
    ========================================================= */

    const customSelect =
        document.getElementById(
            "productUseSelect"
        );

    const selectTrigger =
        document.getElementById(
            "productUseTrigger"
        );

    const selectValue =
        document.getElementById(
            "productUseValue"
        );

    const selectMenu =
        document.getElementById(
            "productUseMenu"
        );

    const hiddenInput =
        document.getElementById(
            "productUse"
        );

    const options =
        customSelect
            ? customSelect.querySelectorAll(
                ".custom-option"
            )
            : [];


    if (
        customSelect &&
        selectTrigger &&
        selectValue &&
        selectMenu &&
        hiddenInput
    ) {


        /* -----------------------------------------------------
           OPEN / CLOSE
        ----------------------------------------------------- */

        function openSelect() {

            customSelect.classList.add("open");

            selectTrigger.setAttribute(
                "aria-expanded",
                "true"
            );

        }


        function closeSelect() {

            customSelect.classList.remove("open");

            selectTrigger.setAttribute(
                "aria-expanded",
                "false"
            );

        }


        function toggleSelect() {

            if (
                customSelect.classList.contains(
                    "open"
                )
            ) {

                closeSelect();

            } else {

                openSelect();

            }

        }


        selectTrigger.addEventListener(
            "click",
            event => {

                event.stopPropagation();

                toggleSelect();

            }
        );


        /* -----------------------------------------------------
           SELECT OPTION
        ----------------------------------------------------- */

        options.forEach(option => {

            option.addEventListener(
                "click",
                event => {

                    event.stopPropagation();


                    const value =
                        option.dataset.value;

                    const text =
                        option.querySelector(
                            ".option-text"
                        ).textContent.trim();


                    hiddenInput.value =
                        value;


                    selectValue.textContent =
                        text;


                    selectValue.classList.remove(
                        "placeholder"
                    );


                    options.forEach(item => {

                        item.classList.remove(
                            "selected"
                        );

                        item.setAttribute(
                            "aria-selected",
                            "false"
                        );

                    });


                    option.classList.add(
                        "selected"
                    );

                    option.setAttribute(
                        "aria-selected",
                        "true"
                    );


                    closeSelect();

                }
            );

        });


        /* -----------------------------------------------------
           CLOSE OUTSIDE
        ----------------------------------------------------- */

        document.addEventListener(
            "click",
            event => {

                if (
                    !customSelect.contains(
                        event.target
                    )
                ) {

                    closeSelect();

                }

            }
        );


        /* -----------------------------------------------------
           ESC
        ----------------------------------------------------- */

        document.addEventListener(
            "keydown",
            event => {

                if (event.key === "Escape") {

                    closeSelect();

                }

            }
        );


        /* -----------------------------------------------------
           KEYBOARD SUPPORT
        ----------------------------------------------------- */

        selectTrigger.addEventListener(
            "keydown",
            event => {

                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {

                    event.preventDefault();

                    toggleSelect();

                }


                if (
                    event.key === "ArrowDown"
                ) {

                    event.preventDefault();

                    openSelect();

                    if (options.length) {
                        options[0].focus();
                    }

                }

            }
        );


        options.forEach((option, index) => {

            option.setAttribute(
                "tabindex",
                "0"
            );


            option.addEventListener(
                "keydown",
                event => {

                    if (
                        event.key === "Enter" ||
                        event.key === " "
                    ) {

                        event.preventDefault();

                        option.click();

                    }


                    if (
                        event.key === "ArrowDown"
                    ) {

                        event.preventDefault();

                        const next =
                            options[index + 1];

                        if (next) {
                            next.focus();
                        }

                    }


                    if (
                        event.key === "ArrowUp"
                    ) {

                        event.preventDefault();

                        const previous =
                            options[index - 1];

                        if (previous) {

                            previous.focus();

                        } else {

                            selectTrigger.focus();

                        }

                    }

                }
            );

        });

    }



    /* =========================================================
       FORM
    ========================================================= */

    const form =
        document.getElementById(
            "customOrderForm"
        );

    const successOverlay =
        document.getElementById(
            "successOverlay"
        );

    const successClose =
        document.getElementById(
            "successClose"
        );

    const successDone =
        document.getElementById(
            "successDone"
        );


    if (
        form &&
        successOverlay
    ) {

        form.addEventListener(
            "submit",
            event => {

                event.preventDefault();


                /* ---------------------------------------------
                   CUSTOM DROPDOWN VALIDATION
                --------------------------------------------- */

                const productUse =
                    document.getElementById(
                        "productUse"
                    );


                if (
                    productUse &&
                    !productUse.value
                ) {

                    const customSelect =
                        document.getElementById(
                            "productUseSelect"
                        );


                    const trigger =
                        document.getElementById(
                            "productUseTrigger"
                        );


                    customSelect.classList.add(
                        "validation-error"
                    );


                    trigger.focus();


                    setTimeout(() => {

                        customSelect.classList.remove(
                            "validation-error"
                        );

                    }, 1000);


                    return;

                }


                /* ---------------------------------------------
                   SHOW SUCCESS
                --------------------------------------------- */

                successOverlay.classList.add(
                    "show"
                );


                document.body.style.overflow =
                    "hidden";

            }
        );

    }



    /* =========================================================
       SUCCESS CLOSE
    ========================================================= */

    function closeSuccess() {

        if (!successOverlay) return;

        successOverlay.classList.remove(
            "show"
        );

        document.body.style.overflow =
            "";

    }


    if (successClose) {

        successClose.addEventListener(
            "click",
            closeSuccess
        );

    }


    if (successDone) {

        successDone.addEventListener(
            "click",
            closeSuccess
        );

    }


    if (successOverlay) {

        successOverlay.addEventListener(
            "click",
            event => {

                if (
                    event.target ===
                    successOverlay
                ) {

                    closeSuccess();

                }

            }
        );

    }


    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                successOverlay &&
                successOverlay.classList.contains(
                    "show"
                )
            ) {

                closeSuccess();

            }

        }
    );



    /* =========================================================
       SCROLL REVEAL
    ========================================================= */

    const revealElements =
        document.querySelectorAll(
            ".reveal"
        );


    if (
        "IntersectionObserver"
        in window
    ) {

        const observer =
            new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "active"
                            );

                            observer.unobserve(
                                entry.target
                            );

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

            element.classList.add(
                "active"
            );

        });

    }

});