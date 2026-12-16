// =====================================
// ONBOARDING STEPS
// =====================================

const onboardingSteps = [

    {
        image: "images/onboarding-1.jpg",
        title: "En stund för dig",
        description:
            "Mjuka yoga- och avslappningsövningar som hjälper dig att hitta lugn och balans i vardagen."
    },

    {
        image: "images/onboarding-2.jpg",
        title: "Övningar för alla",
        description:
            "Välj bland olika yogapass – för avslappning, styrka, rörlighet och mer energi."
    },

    {
        image: "images/onboarding-3.jpg",
        title: "Skapa din rutin",
        description:
            "Bygg en hälsosam vana med korta och enkla pass, när det passar dig."
    }

];

let currentStep = 0;


// =====================================
// HTML ELEMENTS
// =====================================

const image = document.getElementById("onboarding-image");
const title = document.getElementById("onboarding-title");
const description = document.getElementById("onboarding-description");

const nextButton = document.getElementById("next-button");
const skipButton = document.getElementById("skip-button");

const dots = document.querySelectorAll(".dot");


// =====================================
// SHOW CURRENT STEP
// =====================================

function showStep() {

    const step = onboardingSteps[currentStep];

    image.src = step.image;
    image.alt = step.title;

    title.textContent = step.title;
    description.textContent = step.description;

    dots.forEach(function(dot, index) {

        dot.classList.toggle(
            "active",
            index === currentStep
        );

    });

    if (currentStep === onboardingSteps.length - 1) {

        nextButton.textContent = "Kom igång →";

    } else {

        nextButton.textContent = "Nästa →";

    }

}


// =====================================
// NEXT BUTTON
// =====================================

nextButton.addEventListener("click", function() {

    if (currentStep < onboardingSteps.length - 1) {

        currentStep++;
        showStep();

    } else {

        window.location.href = "language.html";

    }

});


// =====================================
// SKIP BUTTON
// =====================================

skipButton.addEventListener("click", function() {

    window.location.href = "language.html";

});


// =====================================
// INITIALIZE
// =====================================

showStep();