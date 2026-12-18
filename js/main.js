/* ============================================================
   Verdant Outdoor — Multi-page interactions (vanilla JS)
   Works on index / products / product-detail / about / contact.
   Every module guards for missing elements so pages never error.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- 1. Mobile navigation ---------- */
  var navToggle = document.getElementById("navToggle");
  var navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = navMenu.classList.toggle("open");
      navToggle.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- 2. Header shadow + back-to-top ---------- */
  var header = document.getElementById("header");
  var backTop = document.getElementById("backTop");

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle("scrolled", y > 20);
    if (backTop) backTop.classList.toggle("show", y > 520);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backTop) {
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- 3. Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- 4. Animated counters ---------- */
  var counters = document.querySelectorAll(".stat-num");
  function runCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    var duration = 1600;
    var start = null;
    function frame(now) {
      if (!start) start = now;
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = Math.floor(target * eased);
      el.textContent = value.toLocaleString("en-US") + suffix;
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = target.toLocaleString("en-US") + suffix;
      }
    }
    requestAnimationFrame(frame);
  }
  if ("IntersectionObserver" in window && counters.length) {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -30px 0px" }
    );
    counters.forEach(function (el) { counterObserver.observe(el); });
  } else {
    counters.forEach(runCounter);
  }

  /* ---------- 5. Product category filter (products.html) ---------- */
  var filterBar = document.getElementById("filterBar");
  if (filterBar) {
    var cards = Array.prototype.slice.call(
      document.querySelectorAll("#productGrid .product-card")
    );
    var emptyState = document.getElementById("filterEmpty");

    filterBar.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBar.querySelectorAll(".filter-btn").forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");

        var category = btn.getAttribute("data-filter");
        var visible = 0;

        cards.forEach(function (card) {
          var match =
            category === "all" ||
            card.getAttribute("data-category") === category;
          if (match) {
            card.style.display = "";
            card.classList.add("visible");
            visible++;
          } else {
            card.style.display = "none";
          }
        });

        if (emptyState) {
          emptyState.style.display = visible === 0 ? "block" : "none";
        }
      });
    });
  }

  /* ---------- 6. FAQ accordion (all pages) ---------- */
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".faq-item");
      if (!item) return;
      var answer = item.querySelector(".faq-a");
      var list = item.closest(".faq-list");
      var isOpen = item.classList.contains("open");

      // Close siblings within the same list (single-open accordion)
      if (list) {
        list.querySelectorAll(".faq-item.open").forEach(function (other) {
          if (other !== item) {
            other.classList.remove("open");
            var otherAnswer = other.querySelector(".faq-a");
            var otherBtn = other.querySelector(".faq-q");
            if (otherAnswer) otherAnswer.style.maxHeight = null;
            if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
          }
        });
      }

      if (isOpen) {
        item.classList.remove("open");
        if (answer) answer.style.maxHeight = null;
        btn.setAttribute("aria-expanded", "false");
      } else {
        item.classList.add("open");
        if (answer) answer.style.maxHeight = answer.scrollHeight + "px";
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---------- 7. Product detail gallery (product-detail.html) ---------- */
  var mainImg = document.getElementById("pdMainImg");
  document.querySelectorAll(".pd-thumb").forEach(function (thumb) {
    thumb.addEventListener("click", function () {
      document.querySelectorAll(".pd-thumb").forEach(function (t) {
        t.classList.remove("is-active");
      });
      thumb.classList.add("is-active");
      if (mainImg) {
        mainImg.src = thumb.getAttribute("data-src");
        var alt = thumb.getAttribute("data-alt");
        if (alt) mainImg.alt = alt;
      }
    });
  });

  /* ---------- 8. Product detail tabs (product-detail.html) ---------- */
  var tabButtons = document.querySelectorAll(".pd-tab-btn");
  if (tabButtons.length) {
    tabButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-tab");
        tabButtons.forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");

        document.querySelectorAll(".pd-tab-panel").forEach(function (panel) {
          panel.classList.remove("is-active");
        });
        var panel = document.getElementById("tab-" + target);
        if (panel) panel.classList.add("is-active");
      });
    });
  }

  /* ---------- 9. Quantity stepper (product-detail.html) ---------- */
  var qtyInput = document.getElementById("qty");
  if (qtyInput) {
    var qtyMinus = document.getElementById("qtyMinus");
    var qtyPlus = document.getElementById("qtyPlus");
    var min = parseInt(qtyInput.getAttribute("min"), 10) || 1;
    var step = parseInt(qtyInput.getAttribute("step"), 10) || 1;

    function clampQty(value) {
      var n = parseInt(value, 10);
      if (isNaN(n) || n < min) n = min;
      return n;
    }
    if (qtyMinus) {
      qtyMinus.addEventListener("click", function () {
        qtyInput.value = clampQty((parseInt(qtyInput.value, 10) || min) - step);
      });
    }
    if (qtyPlus) {
      qtyPlus.addEventListener("click", function () {
        qtyInput.value = (parseInt(qtyInput.value, 10) || min) + step;
      });
    }
    qtyInput.addEventListener("change", function () {
      qtyInput.value = clampQty(qtyInput.value);
    });
  }

  /* ---------- 10. Inquiry form validation + demo submit ---------- */
  var form = document.getElementById("inquiryForm");
  if (form) {
    var successBox = document.getElementById("formSuccess");

    function setFieldError(field, message) {
      var group = field.closest(".form-group");
      var error = group ? group.querySelector(".error-msg") : null;
      if (message) {
        if (group) group.classList.add("invalid");
        if (error) error.textContent = message;
      } else {
        if (group) group.classList.remove("invalid");
        if (error) error.textContent = "";
      }
    }

    var nameField = document.getElementById("fullName");
    var emailField = document.getElementById("email");
    var messageField = document.getElementById("message");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var valid = true;

      if (nameField && !nameField.value.trim()) {
        setFieldError(nameField, "Please enter your name.");
        valid = false;
      } else if (nameField) {
        setFieldError(nameField, "");
      }

      var emailValue = emailField ? emailField.value.trim() : "";
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);
      if (emailField && !emailOk) {
        setFieldError(emailField, "Please enter a valid business email.");
        valid = false;
      } else if (emailField) {
        setFieldError(emailField, "");
      }

      var messageValue = messageField ? messageField.value.trim() : "";
      if (messageField && messageValue.length < 10) {
        setFieldError(messageField, "Please describe your needs (at least 10 characters).");
        valid = false;
      } else if (messageField) {
        setFieldError(messageField, "");
      }

      if (!valid) {
        var firstInvalid = form.querySelector(".form-group.invalid input, .form-group.invalid textarea");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // DEMO ONLY: no backend is connected.
      // Before launch, replace this block with a POST to Formspree / EmailJS /
      // your own API, or wire the form to a CRM (HubSpot / Zoho / 飞书多维表格).
      if (successBox) {
        successBox.hidden = false;
        successBox.classList.add("show");
        successBox.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      form.reset();
    });

    // Clear a field's error as the user types
    form.querySelectorAll("input, textarea").forEach(function (field) {
      field.addEventListener("input", function () {
        setFieldError(field, "");
      });
    });
  }

  /* ---------- 11. Pre-fill product from ?product= (detail -> contact) ---------- */
  var productSelect = document.getElementById("product");
  if (productSelect) {
    var params = new URLSearchParams(window.location.search);
    var productKey = params.get("product");
    if (productKey) {
      var option = productSelect.querySelector(
        'option[value="' + productKey + '"]'
      );
      if (option) {
        productSelect.value = productKey;
        var messageBox = document.getElementById("message");
        if (messageBox && !messageBox.value.trim()) {
          var label = option.textContent.trim();
          messageBox.value =
            "Hello Verdant team,\n\n" +
            "I am interested in: " + label + ".\n" +
            "Please send the wholesale price, MOQ, lead time and customization options.\n\n" +
            "Thank you.";
        }
      }
    }
  }
})();
