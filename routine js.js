// Toggle the visibility of the info section for each health category
function toggleSection(infoId) {
    const infoDiv = document.getElementById(infoId);
    if (infoDiv.style.display === "none" || infoDiv.style.display === "") {
        infoDiv.style.display = "block";
    } else {
        infoDiv.style.display = "none";
    }
}

// Update health info based on age group selection
function updateHealthInfo() {
    const ageGroup = document.getElementById("age").value;

    let sleepText, waterText, dietText, exerciseText, screentimeText, mentalhealthText;

    switch (ageGroup) {
        case "child":
            sleepText = "Children need around 9-11 hours of sleep per day for proper growth and development.";
            waterText = "Children should drink at least 1.5-2 liters of water a day.";
            dietText = "A balanced diet with fruits, vegetables, and proteins is essential for growth.";
            exerciseText = "Active play, outdoor games, and some light sports are ideal for kids.";
            screentimeText = "Limit screen time to 1-2 hours per day.";
            mentalhealthText = "Encourage social activities and outdoor play to improve emotional well-being.";
            break;

        case "teen":
            sleepText = "Teens should aim for 8-10 hours of sleep per day to support their growing bodies.";
            waterText = "Teens should aim to drink about 2-3 liters of water daily.";
            dietText = "A healthy diet rich in protein, fruits, vegetables, and whole grains is crucial.";
            exerciseText = "Teenagers should engage in 60 minutes of physical activity most days.";
            screentimeText = "Limit screen time to 2 hours per day, focusing on productivity and relaxation.";
            mentalhealthText = "Teens should prioritize mental well-being by managing stress and staying connected with others.";
            break;

        case "adult":
            sleepText = "Adults should aim for 7-9 hours of sleep each night.";
            waterText = "Adults should drink around 2-3 liters of water daily, depending on activity level.";
            dietText = "A balanced diet with lean proteins, vegetables, and healthy fats is important.";
            exerciseText = "Aim for at least 30 minutes of exercise 5 days a week.";
            screentimeText = "Limit screen time to 2-3 hours per day for better sleep and posture.";
            mentalhealthText = "Prioritize mental health by practicing mindfulness, stress management, and social connections.";
            break;

        case "senior":
            sleepText = "Seniors should aim for 7-8 hours of sleep to maintain overall health and cognitive function.";
            waterText = "Seniors should drink at least 2 liters of water daily to stay hydrated.";
            dietText = "A diet rich in fiber, vitamins, and calcium helps seniors maintain bone and digestive health.";
            exerciseText = "Engage in moderate activities like walking, stretching, or yoga.";
            screentimeText = "Limit screen time to reduce eye strain and improve sleep quality.";
            mentalhealthText = "Engage in social activities, meditation, and hobbies to improve mental well-being.";
            break;
    }

    // Update the health info sections dynamically
    document.getElementById("sleep-text").textContent = sleepText;
    document.getElementById("water-text").textContent = waterText;
    document.getElementById("diet-text").textContent = dietText;
    document.getElementById("exercise-text").textContent = exerciseText;
    document.getElementById("screentime-text").textContent = screentimeText;
    document.getElementById("mentalhealth-text").textContent = mentalhealthText;
}

// Initialize the content for default age selection (child)
updateHealthInfo();

// Toggle the navbar visibility on mobile screens
function toggleMenu() {
    const navbar = document.getElementById("navbar");
    navbar.style.display = (navbar.style.display === "block") ? "none" : "block";
}