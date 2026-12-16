// =====================================
// LANGUAGE SETTINGS
// =====================================

const language = localStorage.getItem("selectedLanguage") || "sv";

const translations = {

    sv: {
        back: "← Tillbaka till övningarna",
        download: "Ladda ner övningen",
        downloaded: "Övningen har lagts till i Mina nedladdningar!",
        alreadyDownloaded: "Övningen finns redan i Mina nedladdningar.",
        subtitles: "Undertexter",
        subtitleText: "Svenska undertexter visas här när de finns tillgängliga.",
        notFound: "Övningen hittades inte",
        notFoundText: "Gå tillbaka till listan med övningar.",
        minutes: "minuter",
        short: "KORTA ÖVNINGAR",
        long: "LÄNGRE PASS"
    },

    en: {
        back: "← Back to Exercises",
        download: "Download Exercise",
        downloaded: "Exercise added to My Downloads!",
        alreadyDownloaded: "This exercise is already in My Downloads.",
        subtitles: "Subtitles",
        subtitleText: "English subtitles will appear here when available.",
        notFound: "Exercise not found",
        notFoundText: "Go back to the exercise list.",
        minutes: "minutes",
        short: "SHORT EXERCISES",
        long: "LONGER SESSIONS"
    }

};


// =====================================
// GET HTML ELEMENTS
// =====================================

const title = document.getElementById("exercise-title");
const category = document.getElementById("exercise-category");
const duration = document.getElementById("exercise-duration");
const description = document.getElementById("exercise-description");

const video = document.getElementById("exercise-video");
const downloadButton = document.getElementById("download-button");
const backButton = document.getElementById("back-button");

const params = new URLSearchParams(window.location.search);
const exerciseId = params.get("id");


// =====================================
// EXERCISES DATA
// =====================================

const exercises = {

    1: {
        category: "short",
        duration: "2",
        sv: {
            title: "Styrkeandning",
            description: "Andning i kombination med mjuka handrörelser."
        },
        en: {
            title: "Power Breathing",
            description: "Breathing combined with gentle hand movements."
        }
    },

    2: {
        category: "short",
        duration: "2–3",
        sv: {
            title: "Ankra i kroppen",
            description: "En övning för att känna dig lugn och trygg."
        },
        en: {
            title: "Grounding in Your Body",
            description: "An exercise to help you feel calm and safe."
        }
    },

    3: {
        category: "short",
        duration: "5",
        sv: {
            title: "Jordning: Landa i nuet",
            description: "En mjuk övning för att bli mer medveten om din kropp."
        },
        en: {
            title: "Grounding: Be Present",
            description: "A gentle exercise to become more aware of your body."
        }
    },

    4: {
        category: "short",
        duration: "5–7",
        sv: {
            title: "Fysiologisk suck: Längre utandning",
            description: "En andningsövning med längre utandning."
        },
        en: {
            title: "Physiological Sigh: Longer Exhale",
            description: "A breathing exercise with a longer exhale."
        }
    },

    5: {
        category: "short",
        duration: "5–7",
        sv: {
            title: "Sammanhängande andning: Lugn rytm",
            description: "Långsam andning i en lugn och jämn rytm."
        },
        en: {
            title: "Coherent Breathing: Calm Rhythm",
            description: "Slow breathing in a calm and steady rhythm."
        }
    },

    6: {
        category: "short",
        duration: "5",
        sv: {
            title: "Ansikte, käke, nacke och axlar",
            description: "Mjuk avslappning för ansikte, nacke och axlar."
        },
        en: {
            title: "Face, Jaw, Neck and Shoulders",
            description: "Gentle relaxation for your face, jaw, neck and shoulders."
        }
    },

    7: {
        category: "short",
        duration: "6–8",
        sv: {
            title: "Vila med barnet nära",
            description: "En avslappnande övning med ditt barn nära dig."
        },
        en: {
            title: "Rest with Your Baby",
            description: "A relaxing exercise with your baby close to you."
        }
    },

    8: {
        category: "long",
        duration: "10–15",
        sv: {
            title: "Stresslindring: Släpp trycket",
            description: "Mjuka rörelser som hjälper dig att släppa stress och spänningar."
        },
        en: {
            title: "Stress Relief: Release the Pressure",
            description: "Gentle movements to help release stress and tension."
        }
    },

    9: {
        category: "long",
        duration: "10–15",
        sv: {
            title: "Öka cirkulationen",
            description: "Mjuka rörelser för att förbättra blodcirkulationen."
        },
        en: {
            title: "Improve Circulation",
            description: "Gentle movements to help improve blood circulation."
        }
    },

    10: {
        category: "long",
        duration: "12–15",
        sv: {
            title: "Vilopaus under dagen",
            description: "En avkopplande paus under dagen."
        },
        en: {
            title: "A Relaxing Break During the Day",
            description: "A relaxing break during your day."
        }
    },

    11: {
        category: "long",
        duration: "20",
        sv: {
            title: "Avslappning inför sömn",
            description: "En guidad avslappning inför läggdags."
        },
        en: {
            title: "Relaxation Before Sleep",
            description: "A guided relaxation exercise before bedtime."
        }
    }

};


// =====================================
// VIDEO SETTINGS
// =====================================

const testVideo = "test-video.mp4";


// =====================================
// DISPLAY SELECTED EXERCISE
// =====================================

const selectedExercise = exercises[exerciseId];

document.documentElement.lang = language;

if (selectedExercise) {

    const exerciseText = selectedExercise[language];

    title.textContent = exerciseText.title;

    category.textContent =
        translations[language][selectedExercise.category];

    duration.textContent =
        selectedExercise.duration + " " + translations[language].minutes;

    description.textContent = exerciseText.description;

    video.querySelector("source").src = testVideo;

    video.load();

} else {

    title.textContent = translations[language].notFound;
    description.textContent = translations[language].notFoundText;

    downloadButton.disabled = true;

}


// =====================================
// TRANSLATE BUTTONS AND SUBTITLES
// =====================================

backButton.textContent = translations[language].back;
downloadButton.textContent = translations[language].download;

const subtitleTitle = document.querySelector(".subtitle-info h3");
const subtitleText = document.querySelector(".subtitle-info p");

if (subtitleTitle) {
    subtitleTitle.textContent = translations[language].subtitles;
}

if (subtitleText) {
    subtitleText.textContent = translations[language].subtitleText;
}


// =====================================
// DOWNLOAD EXERCISE
// =====================================

downloadButton.addEventListener("click", function () {

    if (!selectedExercise) return;

    // Get saved downloads
    let downloads = JSON.parse(
        localStorage.getItem("myDownloads") || "[]"
    );

    // Check if exercise is already saved
    if (!downloads.includes(Number(exerciseId))) {

        downloads.push(Number(exerciseId));

        localStorage.setItem(
            "myDownloads",
            JSON.stringify(downloads)
        );

        alert(translations[language].downloaded);

    } else {

        alert(translations[language].alreadyDownloaded);

    }

    // Download video file
    const link = document.createElement("a");

    link.href = testVideo;
    link.download = "I-CAN-Yoga-Exercise-" + exerciseId + ".mp4";

    document.body.appendChild(link);
    link.click();
    link.remove();

});


// =====================================
// BACK TO EXERCISES
// =====================================

backButton.addEventListener("click", function () {

    window.location.href = "exercises.html";

});