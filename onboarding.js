document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // TRANSLATIONS
    // =====================================

    const translations = {

        sv: {
            steps: [
                {
                    title: "En stund för dig",
                    description: "Mjuka yoga- och avslappningsövningar som hjälper dig att hitta lugn och balans i vardagen."
                },
                {
                    title: "Övningar för alla",
                    description: "Välj bland olika yogapass – för avslappning, styrka, rörlighet och mer energi."
                },
                {
                    title: "Skapa din rutin",
                    description: "Bygg en hälsosam vana med korta och enkla pass, när det passar dig."
                }
            ],
            next: "Nästa →",
            start: "Kom igång →",
            skip: "Hoppa över"
        },

        en: {
            steps: [
                {
                    title: "A moment for you",
                    description: "Gentle yoga and relaxation exercises that help you find calm and balance in your everyday life."
                },
                {
                    title: "Exercises for everyone",
                    description: "Choose from different yoga sessions for relaxation, strength, flexibility and more energy."
                },
                {
                    title: "Build your routine",
                    description: "Create a healthy habit with short and simple sessions, whenever it suits you."
                }
            ],
            next: "Next →",
            start: "Get started →",
            skip: "Skip"
        }

    };


    // =====================================
    // IMAGES
    // =====================================

    const images = [
        "images/onboarding-1.jpg",
        "images/onboarding-2.jpg",
        "images/onboarding-3.jpg"
    ];


    // =====================================
    // SELECT LANGUAGE
    // =====================================

    const selectedLanguage =
        localStorage.getItem("selectedLanguage") || "sv";

    const language =
        translations[selectedLanguage] || translations.sv;

    document.documentElement.lang = selectedLanguage;


    // =====================================
    // HTML ELEMENTS
    // =====================================

    const image = document.getElementById("onboarding-image");
    const title = document.getElementById("onboarding-title");
    const description = document.getElementById("onboarding-description");
    const nextButton = document.getElementById("next-button");
    const skipButton = document.getElementById("skip-button");
    const dots = document.querySelectorAll(".dot");

    let currentStep = 0;


    // =====================================
    // FINISH ONBOARDING
    // =====================================

    function finishOnboarding() {

        localStorage.setItem("onboardingCompleted", "true");

        window.location.href = "index.html";

    }


    // =====================================
    // SHOW STEP
    // =====================================

    function showStep() {

        const step = language.steps[currentStep];

        image.src = images[currentStep];
        image.alt = step.title;

        title.textContent = step.title;
        description.textContent = step.description;

        dots.forEach(function(dot, index) {
            dot.classList.toggle("active", index === currentStep);
        });

        nextButton.textContent =
            currentStep === 2 ? language.start : language.next;

        skipButton.textContent = language.skip;

    }


    // =====================================
    // NEXT BUTTON
    // =====================================

    nextButton.addEventListener("click", function() {

        if (currentStep < 2) {
            currentStep++;
            showStep();
        } else {
            finishOnboarding();
        }

    });


    // =====================================
    // SKIP BUTTON
    // =====================================

    skipButton.addEventListener("click", function() {
        finishOnboarding();
    });


    // =====================================
    // START
    // =====================================

    showStep();

});