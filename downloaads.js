// =====================================
// I CAN YOGA - DOWNLOADS PAGE
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // LANGUAGE SETTINGS
    // =====================================

    let language = localStorage.getItem("selectedLanguage");

    console.log("Selected language:", language);

    if (language !== "en" && language !== "sv") {
        language = "sv";
    }

    console.log("Downloads page language:", language);

    const translations = {

        sv: {
            navHome: "Hem",
            navExercises: "Övningar",
            navDownloads: "Nedladdningar",

            title: "↓ Mina nedladdningar",
            description: "Dina sparade övningar visas här.",
            empty: "Du har inga nedladdade övningar ännu.",

            remove: "Ta bort",
            minutes: "minuter",
            short: "Korta övningar",
            long: "Längre pass",

            footer: "🌿 I CAN Yoga – Ta hand om dig själv."
        },

        en: {
            navHome: "Home",
            navExercises: "Exercises",
            navDownloads: "My Downloads",

            title: "↓ My Downloads",
            description: "Your saved exercises will appear here.",
            empty: "You have no downloaded exercises yet.",

            remove: "Remove",
            minutes: "minutes",
            short: "Short Exercises",
            long: "Longer Sessions",

            footer: "🌿 I CAN Yoga – Take care of yourself."
        }

    };


    // =====================================
    // EXERCISES DATA
    // =====================================

    const exercises = {

        1: {
            duration: "2",
            category: "short",
            sv: "Styrkeandning",
            en: "Power Breathing"
        },

        2: {
            duration: "2–3",
            category: "short",
            sv: "Ankra i kroppen",
            en: "Grounding in Your Body"
        },

        3: {
            duration: "5",
            category: "short",
            sv: "Jordning: Landa i nuet",
            en: "Grounding: Be Present"
        },

        4: {
            duration: "5–7",
            category: "short",
            sv: "Fysiologisk suck: Längre utandning",
            en: "Physiological Sigh: Longer Exhale"
        },

        5: {
            duration: "5–7",
            category: "short",
            sv: "Sammanhängande andning: Lugn rytm",
            en: "Coherent Breathing: Calm Rhythm"
        },

        6: {
            duration: "5",
            category: "short",
            sv: "Ansikte, käke, nacke och axlar",
            en: "Face, Jaw, Neck and Shoulders"
        },

        7: {
            duration: "6–8",
            category: "short",
            sv: "Vila med barnet nära",
            en: "Rest with Your Baby"
        },

        8: {
            duration: "10–15",
            category: "long",
            sv: "Stresslindring: Släpp trycket",
            en: "Stress Relief: Release the Pressure"
        },

        9: {
            duration: "10–15",
            category: "long",
            sv: "Öka cirkulationen",
            en: "Improve Circulation"
        },

        10: {
            duration: "12–15",
            category: "long",
            sv: "Vilopaus under dagen",
            en: "A Relaxing Break During the Day"
        },

        11: {
            duration: "20",
            category: "long",
            sv: "Avslappning inför sömn",
            en: "Relaxation Before Sleep"
        }

    };


    // =====================================
    // HTML ELEMENTS
    // =====================================

    const downloadsList = document.getElementById("downloads-list");
    const emptyMessage = document.getElementById("empty-downloads");


    // =====================================
    // TRANSLATE PAGE
    // =====================================

    function translatePage() {

        document.documentElement.lang = language;

        document.getElementById("downloads-title").textContent =
            translations[language].title;

        document.getElementById("downloads-description").textContent =
            translations[language].description;

        document.getElementById("footer-text").textContent =
            translations[language].footer;

        emptyMessage.textContent =
            translations[language].empty;

        document.querySelectorAll("[data-i18n]").forEach(function(element) {

            const key = element.dataset.i18n;

            if (translations[language][key]) {
                element.textContent = translations[language][key];
            }

        });

    }


    // =====================================
    // DISPLAY SAVED DOWNLOADS
    // =====================================

    function renderDownloads() {

        downloadsList.innerHTML = "";

        let downloads = [];

        try {

            downloads = JSON.parse(
                localStorage.getItem("myDownloads") || "[]"
            );

        } catch (error) {

            console.error("Could not read saved downloads:", error);
            downloads = [];

        }

        if (!Array.isArray(downloads) || downloads.length === 0) {

            emptyMessage.hidden = false;
            return;

        }

        emptyMessage.hidden = true;

        downloads.forEach(function(id) {

            const exercise = exercises[id];

            if (!exercise) return;

            const card = document.createElement("div");
            card.className = "download-card";

            const info = document.createElement("div");
            info.className = "download-info";

            const exerciseTitle = document.createElement("h3");
            exerciseTitle.textContent = exercise[language];

            const duration = document.createElement("p");

            duration.textContent =
                "⏱ " + exercise.duration + " " +
                translations[language].minutes;

            const category = document.createElement("p");

            category.textContent =
                translations[language][exercise.category];

            const playButton = document.createElement("button");

            playButton.textContent = "▶️";
            playButton.className = "download-play-button";
            playButton.type = "button";

            playButton.addEventListener("click", function() {

                window.location.href = "Player.html?id=" + id;

            });

            const removeButton = document.createElement("button");

            removeButton.textContent =
                translations[language].remove;

            removeButton.className = "remove-download-button";
            removeButton.type = "button";

            removeButton.addEventListener("click", function() {

                removeDownload(id);

            });

            info.appendChild(exerciseTitle);
            info.appendChild(duration);
            info.appendChild(category);

            card.appendChild(info);
            card.appendChild(playButton);
            card.appendChild(removeButton);

            downloadsList.appendChild(card);

        });

    }


    // =====================================
    // REMOVE DOWNLOAD
    // =====================================

    function removeDownload(id) {

        let downloads = [];

        try {

            downloads = JSON.parse(
                localStorage.getItem("myDownloads") || "[]"
            );

        } catch (error) {

            downloads = [];

        }

        downloads = downloads.filter(function(item) {

            return String(item) !== String(id);

        });

        localStorage.setItem(
            "myDownloads",
            JSON.stringify(downloads)
        );

        renderDownloads();

    }


    // =====================================
    // INITIALIZE PAGE
    // =====================================

    translatePage();
    renderDownloads();

});