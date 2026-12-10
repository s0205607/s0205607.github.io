/*jslint browser */
/*global $ */

(function () {
    "use strict";

    const ENDPOINT_URL = "https://formcarry.com/s/KMaRbiSHFmy";
    const STORAGE_KEY = "team_spirit_contact";

    const burgerBtn = document.getElementById("burger-btn");
    const navMenu = document.getElementById("nav-menu");
    const dropdownToggles = document.querySelectorAll(".dropdown-toggle");
    const rosterTabs = document.querySelectorAll("[data-roster-tab]");
    const rosterPanels = document.querySelectorAll("[data-roster-panel]");
    const rosterLinks = document.querySelectorAll("[data-roster]");
    const faqButtons = document.querySelectorAll(".faq-question");

    const form = document.getElementById("contact-form");
    const nameInput = document.getElementById("cf-name");
    const phoneInput = document.getElementById("cf-phone");
    const emailInput = document.getElementById("cf-email");
    const commentInput = document.getElementById("cf-comment");
    const consentInput = document.getElementById("cf-consent");
    const submitBtn = document.getElementById("cf-submit");
    const statusBox = document.getElementById("cf-status");

    function padTwo(num) {
        return (num < 10) ? "0" + String(num) : String(num);
    }

    function initSliders() {
        const $reviews = $(".reviews-slider");
        const $counterCurrent = $("#review-counter .current");
        const $counterTotal = $("#review-counter .total");

        $reviews.on("init reInit afterChange", function (
            ignoreEvent,
            slick,
            currentSlide
        ) {
            const idx = (currentSlide || 0) + 1;
            $counterCurrent.text(padTwo(idx));
            $counterTotal.text(" / " + padTwo(slick.slideCount));
        });

        $reviews.slick({
            adaptiveHeight: true,
            arrows: false,
            dots: false,
            infinite: true,
            slidesToScroll: 1,
            slidesToShow: 1,
            speed: 350
        });

        $("#review-prev").on("click", function () {
            $reviews.slick("slickPrev");
        });

        $("#review-next").on("click", function () {
            $reviews.slick("slickNext");
        });

        $(".clients-slider-1").slick({
            arrows: false,
            autoplay: true,
            autoplaySpeed: 2200,
            dots: false,
            infinite: true,
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {slidesToShow: 4}
                },
                {
                    breakpoint: 768,
                    settings: {slidesToShow: 2}
                }
            ],
            slidesToScroll: 1,
            slidesToShow: 6,
            speed: 450
        });

        $(".clients-slider-2").slick({
            arrows: false,
            autoplay: true,
            autoplaySpeed: 2800,
            dots: false,
            infinite: true,
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {slidesToShow: 4}
                },
                {
                    breakpoint: 768,
                    settings: {slidesToShow: 2}
                }
            ],
            slidesToScroll: 1,
            slidesToShow: 6,
            speed: 450
        });
    }

    function initNavigation() {
        burgerBtn.addEventListener("click", function () {
            const isOpen = navMenu.classList.toggle("is-open");
            burgerBtn.setAttribute("aria-expanded", String(isOpen));
        });

        dropdownToggles.forEach(function (toggle) {
            toggle.addEventListener("click", function (event) {
                if (window.innerWidth < 1024) {
                    event.preventDefault();
                    toggle.parentElement.classList.toggle("open");
                }
            });
        });

        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                if (
                    window.innerWidth < 1024 &&
                    !link.classList.contains("dropdown-toggle")
                ) {
                    navMenu.classList.remove("is-open");
                    burgerBtn.setAttribute("aria-expanded", "false");
                }
            });
        });
    }

    function switchRoster(key) {
        rosterTabs.forEach(function (tab) {
            const active = tab.getAttribute("data-roster-tab") === key;
            tab.classList.toggle("is-active", active);
            tab.setAttribute("aria-pressed", String(active));
        });

        rosterPanels.forEach(function (panel) {
            const active = panel.getAttribute("data-roster-panel") === key;
            panel.classList.toggle("is-active", active);
        });
    }

    function initRosters() {
        rosterTabs.forEach(function (tab) {
            tab.addEventListener("click", function () {
                switchRoster(tab.getAttribute("data-roster-tab"));
            });
        });

        rosterLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                switchRoster(link.getAttribute("data-roster"));
            });
        });
    }

    function initFaq() {
        faqButtons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                const item = btn.parentElement;
                const wasActive = item.classList.contains("active");

                document.querySelectorAll(".faq-item").forEach(function (el) {
                    el.classList.remove("active");
                });

                if (!wasActive) {
                    item.classList.add("active");
                }
            });
        });
    }

    function showStatus(text, type) {
        statusBox.textContent = text;
        statusBox.className = "cf-status " + type;
    }

    function clearErrors() {
        [nameInput, phoneInput, emailInput, commentInput].forEach(
            function (field) {
                field.classList.remove("input-error");
            }
        );
    }

    function failField(field, msg) {
        field.classList.add("input-error");
        field.focus();
        showStatus(msg, "error");
        return false;
    }

    function validateContactForm() {
        const nameVal = nameInput.value.trim();
        const phoneVal = phoneInput.value.trim();
        const emailVal = emailInput.value.trim();
        const commentVal = commentInput.value.trim();

        const nameRegex = /^[A-Za-zА-Яа-яЁё -]{2,100}$/;
        const letterRegex = /[A-Za-zА-Яа-яЁё]/;
        const phoneRegex = /^[+0-9 ()-]{10,20}$/;
        const digitsOnly = phoneVal.replace(/[^0-9]/g, "");
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        clearErrors();

        if (
            !nameVal ||
            !nameRegex.test(nameVal) ||
            !letterRegex.test(nameVal)
        ) {
            return failField(
                nameInput,
                "Имя должно содержать только буквы (без цифр)."
            );
        }

        if (
            !phoneVal ||
            !phoneRegex.test(phoneVal) ||
            digitsOnly.length < 10 ||
            digitsOnly.length > 15
        ) {
            return failField(
                phoneInput,
                "Телефон не должен содержать буквы (10–15 цифр)."
            );
        }

        if (!emailVal || !emailRegex.test(emailVal)) {
            return failField(
                emailInput,
                "Введите корректный E-mail."
            );
        }

        if (!commentVal || commentVal.length < 5) {
            return failField(
                commentInput,
                "Введите комментарий (минимум 5 символов)."
            );
        }

        if (!consentInput.checked) {
            consentInput.focus();
            showStatus(
                "Подтвердите согласие на обработку персональных данных.",
                "error"
            );
            return false;
        }

        return true;
    }

    function saveDraft() {
        const data = {
            comment: commentInput.value,
            consent: consentInput.checked,
            email: emailInput.value,
            fullname: nameInput.value,
            phone: phoneInput.value
        };
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch (ignore) {
            return;
        }
    }

    function restoreDraft() {
        let raw = null;
        try {
            raw = window.localStorage.getItem(STORAGE_KEY);
        } catch (ignore) {
            return;
        }
        if (!raw) {
            return;
        }
        try {
            const data = JSON.parse(raw);
            nameInput.value = data.fullname || "";
            phoneInput.value = data.phone || "";
            emailInput.value = data.email || "";
            commentInput.value = data.comment || "";
            consentInput.checked = Boolean(data.consent);
        } catch (ignore) {
            return;
        }
    }

    function initForm() {
        restoreDraft();

        form.addEventListener("input", function (event) {
            event.target.classList.remove("input-error");
            saveDraft();
        });

        consentInput.addEventListener("change", saveDraft);

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            statusBox.textContent = "";
            statusBox.className = "cf-status";

            if (!validateContactForm()) {
                return;
            }

            submitBtn.disabled = true;
            submitBtn.textContent = "Отправка...";

            const payload = {
                comment: commentInput.value.trim(),
                consent: consentInput.checked,
                email: emailInput.value.trim(),
                fullname: nameInput.value.trim(),
                phone: phoneInput.value.trim()
            };

            window.fetch(ENDPOINT_URL, {
                body: JSON.stringify(payload),
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                },
                method: "POST"
            }).then(function (response) {
                if (!response.ok) {
                    throw new Error("HTTP " + String(response.status));
                }
                return response.json();
            }).then(function () {
                form.reset();
                try {
                    window.localStorage.removeItem(STORAGE_KEY);
                } catch (ignore) {
                    showStatus("Заявка успешно отправлена!", "success");
                    return;
                }
                showStatus("Заявка успешно отправлена!", "success");
            }).catch(function () {
                showStatus(
                    "Ошибка при отправке. Попробуйте ещё раз.",
                    "error"
                );
            }).finally(function () {
                submitBtn.disabled = false;
                submitBtn.textContent = "Отправить заявку";
            });
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        initNavigation();
        initRosters();
        initFaq();
        initForm();
        initSliders();
    });
}());
