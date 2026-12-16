// =====================================
// LANGUAGE SETTINGS
// =====================================

const language = localStorage.getItem("selectedLanguage") || "sv";

const translations = {

    sv: {
        navHome: "Hem",
        navExercises: "Övningar",
        navDownloads: "Nedladdningar",

        homeTitle: "🧘 Hitta ditt lugn",
        homeText1: "Ta en stund för dig själv.",
        homeText2: "Utforska mjuka yoga- och avslappningsövningar.",
        exploreButton: "Utforska övningarna",

        exerciseTitle: "Våra övningar",
        exerciseDescription: "Välj en övning som passar dina behov och ta en stund för att koppla av och må bra.",

        shortTitle: "🧍 Korta övningar",
        longTitle: "🧘 Längre pass",

        downloadsTitle: "↓ Mina nedladdningar",
        downloadsDescription: "Dina sparade övningar visas här.",

        footerText: "🌿 I CAN Yoga – Ta hand om dig själv.",

        duration: "min",
        categoryShort: "Korta övningar",
        categoryLong: "Längre pass"
    },

    en: {
        navHome: "Home",
        navExercises: "Exercises",
        navDownloads: "Downloads",

        homeTitle: "🧘 Find Your Calm",
        homeText1: "Take a moment for yourself.",
        homeText2: "Explore gentle yoga and relaxation exercises.",
        exploreButton: "Explore Exercises",

        exerciseTitle: "Our Exercises",
        exerciseDescription: "Choose an exercise that suits your needs and take a moment to relax and feel good.",

        shortTitle: "🧍 Short Exercises",
        longTitle: "🧘 Longer Sessions",

        downloadsTitle: "↓ My Downloads",
        downloadsDescription: "Your saved exercises will appear here.",

        footerText: "🌿 I CAN Yoga – Take care of yourself.",

        duration: "min",
        categoryShort: "Short Exercises",
        categoryLong: "Longer Sessions"
    }

};


// =====================================
// TRANSLATE PAGE
// =====================================

function translatePage() {

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(function(element) {

        const key = element.dataset.i18n;

        if (translations[language][key]) {
            element.textContent = translations[language][key];
        }

    });

}


// =====================================
// EXERCISES DATA
// =====================================

const exercises = [

    {
        id: 1,
        category: "short",
        duration: "2",
        icon: "🌬️",
        sv: {
            name: "Styrkeandning",
            description: "Andning i kombination med mjuka handrörelser."
        },
        en: {
            name: "Power Breathing",
            description: "Breathing combined with gentle hand movements."
        }
    },

    {
        id: 2,
        category: "short",
        duration: "2–3",
        icon: "🌿",
        sv: {
            name: "Ankra i kroppen",
            description: "En grundande övning som hjälper dig att känna lugn och trygghet."
        },
        en: {
            name: "Grounding in Your Body",
            description: "A grounding exercise that helps you feel calm and safe."
        }
    },

    {
        id: 3,
        category: "short",
        duration: "5",
        icon: "🌱",
        sv: {
            name: "Jordning: Landa i nuet",
            description: "En mjuk övning för att bli mer medveten om din kropp."
        },
        en: {
            name: "Grounding: Be Present",
            description: "A gentle exercise to become more aware of your body."
        }
    },

    {
        id: 4,
        category: "short",
        duration: "5–7",
        icon: "💨",
        sv: {
            name: "Fysiologisk suck: Längre utandning",
            description: "En andningsövning med längre utandning."
        },
        en: {
            name: "Physiological Sigh: Longer Exhale",
            description: "A breathing exercise with a longer exhale."
        }
    },

    {
        id: 5,
        category: "short",
        duration: "5–7",
        icon: "🫁",
        sv: {
            name: "Sammanhängande andning: Lugn rytm",
            description: "Långsam andning i en lugn och jämn rytm."
        },
        en: {
            name: "Coherent Breathing: Calm Rhythm",
            description: "Slow breathing in a calm and steady rhythm."
        }
    },

    {
        id: 6,
        category: "short",
        duration: "5",
        icon: "🧘",
        sv: {
            name: "Ansikte, käke, nacke och axlar",
            description: "Mjuk avslappning för ansikte, käke, nacke och axlar."
        },
        en: {
            name: "Face, Jaw, Neck and Shoulders",
            description: "Gentle relaxation for your face, jaw, neck and shoulders."
        }
    },

    {
        id: 7,
        category: "short",
        duration: "6–8",
        icon: "🤱",
        sv: {
            name: "Vila med barnet nära",
            description: "En avslappnande övning med ditt barn nära dig."
        },
        en: {
            name: "Rest with Your Baby",
            description: "A relaxing exercise with your baby close to you."
        }
    },

    {
        id: 8,
        category: "long",
        duration: "10–15",
        icon: "🤸",
        sv: {
            name: "Stresslindring: Släpp trycket",
            description: "Mjuka rörelser som hjälper dig att släppa stress och spänningar."
        },
        en: {
            name: "Stress Relief: Release the Pressure",
            description: "Gentle movements to help release stress and tension."
        }
    },

    {
        id: 9,
        category: "long",
        duration: "10–15",
        icon: "🌼",
        sv: {
            name: "Öka cirkulationen",
            description: "Mjuka rörelser som hjälper till att öka blodcirkulationen."
        },
        en: {
            name: "Improve Circulation",
            description: "Gentle movements that help improve blood circulation."
        }
    },

    {
        id: 10,
        category: "long",
        duration: "12–15",
        icon: "☁️",
        sv: {
            name: "Vilopaus under dagen",
            description: "En avkopplande paus under dagen."
        },
        en: {
            name: "A Relaxing Break During the Day",
            description: "A relaxing break during your day."
        }
    },

    {
        id: 11,
        category: "long",
        duration: "20",
        icon: "🌙",
        sv: {
            name: "Avslappning inför sömn",
            description: "En guidad avslappningsövning inför läggdags."
        },
        en: {
            name: "Relaxation Before Sleep",
            description: "A guided relaxation exercise before bedtime."
        }
    }

];


// =====================================
// CREATE EXERCISE CARDS
// =====================================

function renderExercises() {

    const shortContainer = document.getElementById("short-exercises");
    const longContainer = document.getElementById("long-exercises");

    // Stop if we are not on the exercises page
    if (!shortContainer || !longContainer) {
        return;
    }

    shortContainer.innerHTML = "";
    longContainer.innerHTML = "";

    exercises.forEach(function(exercise) {

        const exerciseText = exercise[language];

        const card = document.createElement("button");

        card.type = "button";
        card.className = "exercise-card exercise-card-button";

        // Icon
        const icon = document.createElement("span");
        icon.className = "exercise-icon";
        icon.textContent = exercise.icon;

        // Information
        const info = document.createElement("span");
        info.className = "exercise-info";

        // Name
        const title = document.createElement("span");
        title.className = "exercise-name";
        title.textContent = exerciseText.name;

        // Duration
        const duration = document.createElement("span");
        duration.className = "exercise-duration";
        duration.textContent =
            "⏱ " + exercise.duration + " " +
            translations[language].duration;

        // Description
        const description = document.createElement("span");
        description.className = "exercise-description";
        description.textContent = exerciseText.description;

        // Arrow
        const arrow = document.createElement("span");
        arrow.className = "exercise-arrow";
        arrow.textContent = "›";

        info.appendChild(title);
        info.appendChild(duration);
        info.appendChild(description);

        card.appendChild(icon);
        card.appendChild(info);
        card.appendChild(arrow);

        card.addEventListener("click", function() {
            selectExercise(exercise.id);
        });

        if (exercise.category === "short") {
            shortContainer.appendChild(card);
        } else {
            longContainer.appendChild(card);
        }

    });

}


// =====================================
// OPEN EXERCISE PLAYER
// =====================================

function selectExercise(id) {

    const exercise = exercises.find(function(item) {
        return item.id === id;
    });

    if (!exercise) {
        console.error("Exercise not found.");
        return;
    }

    window.location.href = "Player.html?id=" + id;

}


// =====================================
// INITIALIZE PAGE
// =====================================

document.addEventListener("DOMContentLoaded", function() {

    translatePage();

    // Render exercises only on exercises.html
    if (
        document.getElementById("short-exercises") &&
        document.getElementById("long-exercises")
    ) {
        renderExercises();
    }

});