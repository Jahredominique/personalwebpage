function toggleLightMode() {
    document.body.classList.toggle("light-mode");
}

// Simple typing effect for the heading
let description = "My Music Journey";
let index = 0;

function typeText() {
    let typingElement = document.getElementById("type") || document.querySelector(".type");

    if (typingElement && index < description.length) {
        typingElement.textContent += description.charAt(index);
        index++;
        setTimeout(typeText, 80);
    }
}

// Show a greeting based on the time of day
function getGreeting() {
    let hour = new Date().getHours();

    if (hour < 12) {
        return "Good morning!";
    } else if (hour < 18) {
        return "Good afternoon!";
    } else {
        return "Good evening!";
    }
}

function showGreeting() {
    alert(getGreeting() + " Welcome to my music page.");
}

// Display the current year in any element with class="year"
function displayCurrentYear() {
    let yearElements = document.querySelectorAll(".year");
    let currentYear = new Date().getFullYear();

    yearElements.forEach(function (element) {
        element.textContent = currentYear;
    });
}

// Scroll back to the top of the page
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Show or hide a section by id
function toggleSection(sectionId) {
    let section = document.getElementById(sectionId);

    if (section) {
        section.style.display = section.style.display === "none" ? "block" : "none";
    }
}

// Run simple page setup when the script loads
typeText();
displayCurrentYear();
