/*============================================================================================
    # Wrapper Overlay
============================================================================================*/
// document.getElementById("toggle-content").addEventListener("click", function () {
//     // Hide the overlay
//     const overlay = document.getElementById("overlay");
//     overlay.style.display = "none";

    // Play the audio
//    const audioPlayer = document.getElementById("audio-player");
//    audioPlayer.play();  // Start playing the audio
// });

document.getElementById("toggle-content").addEventListener("click", function () {
    var wrapper = document.querySelector(".wrapper"); // Change to wrapper
    var card = document.querySelector(".card");

    // Add the 'hidden' class to start the fade out transition
    wrapper.classList.add("hidden");

    // Wait for the transition to complete
    wrapper.addEventListener("transitionend", function () {
        // After fade out is complete, hide the wrapper and show the card
        wrapper.style.display = "none"; // Hide the wrapper
        card.style.display = "block";   // Show the card
    }, { once: true });

    // Play the audio
    const audioPlayer = document.getElementById("audio-player");
    audioPlayer.play();  // Start playing the audio
});







/** =====================================================
 *  Timer Countdown
  ======================================================= */

function setupCountdown(campaignSelector, startTimeMillis, endTimeMillis) {
    var second = 1000;
    var minute = second * 60;
    var hour = minute * 60;
    var day = hour * 24;

    function calculateRemaining() {
        var now = new Date().getTime();
        return now >= startTimeMillis && now < endTimeMillis ? endTimeMillis - now : 0;
    }

    var didRefresh = false;
    var previousGap = calculateRemaining();

    function countdown() {
        var gap = calculateRemaining();
        var shouldRefresh = previousGap > day && gap <= day || previousGap > 0 && gap === 0;

        previousGap = gap;

        var textDay = Math.floor(gap / day);
        var textHour = Math.floor((gap % day) / hour);
        var textMinute = Math.floor((gap % hour) / minute);
        var textSecond = Math.floor((gap % minute) / second);

        if (document.querySelector(campaignSelector + ' .timer')) {
            document.querySelector(campaignSelector + ' .day').innerText = textDay;
            document.querySelector(campaignSelector + ' .hour').innerText = textHour;
            document.querySelector(campaignSelector + ' .minute').innerText = textMinute;
            document.querySelector(campaignSelector + ' .second').innerText = textSecond;
        }

        if (shouldRefresh && !didRefresh) {
            didRefresh = true;
            setTimeout(function () {
                window.location.reload();
            }, 30000 + Math.random() * 90000);
        }
    }

    countdown();
    setInterval(countdown, 1000);
}

document.addEventListener("DOMContentLoaded", function () {
    // Find the element with tarikh
    const tarikhElement = document.querySelector(".four p:nth-child(2)");
    if (tarikhElement) {
        const text = tarikhElement.textContent.trim(); // e.g., "Sabtu, 13 September 2025"
        const match = text.match(/\d{1,2} [A-Za-z]+ \d{4}/); // Extract "13 September 2025"
        if (match) {
            const dateStr = match[0]; // "13 September 2025"
            const fullDateStr = dateStr + " 11:00:00"; // Add time
            const endDate = new Date(fullDateStr); // Create Date object

            // Call countdown setup
            setupCountdown(".campaign-0", new Date().getTime(), endDate.getTime());
        }
    }
});





/** =====================================================
 *  Add to Calendar
  ======================================================= */
const event = {
    title: "Majlis Perkahwinan Nuraisyah & Farhan",
    startDate: "20250913T030000Z", // 11:00 AM Malaysia Time (GMT+8) = 03:00 UTC
    endDate: "20250913T080000Z",   // 4:00 PM Malaysia Time = 08:00 UTC
    location: "Dewan Banquet, Level 1, Menara Dewan Bahasa dan Pustaka",
    description: "Kami menjemput Dato'/Datin/Tuan/Puan/Encik/Cik seisi keluarga hadir ke majlis perkahwinan puteri kami, Nuraisyah & Farhan pada 13 September 2025 bersamaan 20 Rabi'ul Awwal 1447H, jam 11:00 pagi hingga 4:00 petang.",
    
};

// Function to generate Google Calendar URL
function generateGoogleCalendarLink(event) {
    const { title, startDate, endDate, location, description } = event;

    const baseUrl = "https://calendar.google.com/calendar/render?action=TEMPLATE";
    const params = new URLSearchParams({
        text: title,
        dates: `${startDate}/${endDate}`,
        details: description,
        location: location,
    });

    return `${baseUrl}&${params.toString()}`;
}

// Function to generate ICS file content
function generateICS(event) {
    const { title, startDate, endDate, location, description } = event;

    return `
        BEGIN:VCALENDAR
        VERSION:2.0
        BEGIN:VEVENT
        SUMMARY:${title}
        DTSTART:${startDate}
        DTEND:${endDate}
        LOCATION:${location}
        DESCRIPTION:${description}
        END:VEVENT
        END:VCALENDAR
    `.trim();
}

// Function to download an ICS file
function downloadICS(filename, content) {
    const blob = new Blob([content], { type: "text/calendar" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Handler for Google Calendar button
function addGoogleCalendar() {
    const googleLink = generateGoogleCalendarLink(event);
    window.open(googleLink, "_blank");
}

// Handler for Apple Calendar button
function addAppleCalendar() {
    const icsContent = generateICS(event);
    downloadICS("event.ics", icsContent);
}





/** =====================================================
 *  Location for Google and Waze
  ======================================================= */
function openGoogleMaps() {
    const latitude = 3.1499222;  // Example latitude
    const longitude = 101.6944619;  // Example longitude
    const googleMapsUrl = `https://www.google.com/maps/place/Dewan+Bahasa+dan+Pustaka/@3.1342362,101.7035381,17z/data=!3m1!4b1!4m6!3m5!1s0x31cc49defb217ca9:0x6fb6f14a29cf56d5!8m2!3d3.1342362!4d101.7035381!16s%2Fg%2F1thgdj5h?entry=ttu&g_ep=EgoyMDI1MDcwOS4wIKXMDSoASAFQAw%3D%3D`;

    window.open(googleMapsUrl, "_blank");  // Open in a new tab
}

function openWaze() {
    const latitude = 3.1575;  // Example latitude
    const longitude = 101.7116;  // Example longitude
    const wazeUrl = `https://www.waze.com/live-map/directions?to=ll.3.134387%2C101.702907`;

    window.open(wazeUrl, "_blank");  // Open in a new tab
}





/** =====================================================
    Contact
  ======================================================= */
function openWhatsApp(phoneNumber) {
    const message = "\n\nAssalamualaikum, maaf menggangu. Saya ingin bertanyakan sesuatu berkenaan majlis perkahwinan Nuraisyah & Farhan ini.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");  // Opens WhatsApp in a new tab
}

function makePhoneCall(phoneNumber) {
    const callUrl = `tel:${phoneNumber}`;
    window.location.href = callUrl;  // Opens the phone dialer
}







/** =====================================================
 *  Animation
  ======================================================= */
function reveal() {
    var reveals = document.querySelectorAll(".reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 10;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        } else {
            reveals[i].classList.remove("active");
        }
    }
}

window.addEventListener("scroll", reveal);





/** =====================================================
 *  Background Animation
  ======================================================= */
const petalContainer = document.querySelector('.petal-container');

const maxPetals = 70; // Maximum number of petals allowed at once
const petalInterval = 100; // Interval for creating petals (100 milliseconds)

function createPetal() {
    if (petalContainer.childElementCount < maxPetals) {
        const petal = document.createElement('div');
        petal.className = 'petal';

        const startY = Math.random() * 100; // Randomized vertical start position
        const duration = 4 + Math.random() * 2; // Randomized animation duration (4 to 6 seconds)

        const petalSize = 5 + Math.random() * 10; // Random size between 5px and 20px

        // Randomize the opacity between 0.3 and 0.8 for varied transparency
        const petalOpacity = 0.3 + Math.random() * 0.5; // Randomized opacity

        petal.style.top = `${startY}%`; // Randomized starting vertical position
        petal.style.width = `${petalSize}px`;
        petal.style.height = `${petalSize}px`;
        petal.style.opacity = petalOpacity; // Set the random opacity
        petal.style.animationDuration = `${duration}s`; // Randomized animation duration

        // Randomize the final translation for X and Y for varied movement
        const translateX = 300 + Math.random() * 120; // TranslateX with some randomness
        const translateY = 300 + Math.random() * 120; // TranslateY with some randomness

        petal.style.setProperty('--translate-x', `${translateX}px`); // Set variable for translation X
        petal.style.setProperty('--translate-y', `${translateY}px`); // Set variable for translation Y

        petalContainer.appendChild(petal);

        // Ensure the petal is removed only after the animation completes
        setTimeout(() => {
            petalContainer.removeChild(petal);
        }, duration * 1000); // Convert duration to milliseconds
    }
}

// Create petals at a shorter interval with the defined interval time
setInterval(createPetal, petalInterval); // Create petals every 100 milliseconds




/** =====================================================
 *  Toggle Menu
  ======================================================= */
// ================================== Calendar ==================================
// Get all buttons and their corresponding menus
const toggleButtons = {
    'calendar-btn': 'calendar-menu',
    'location-btn': 'location-menu',
    'music-btn': 'music-menu',
    'rsvp-btn': 'rsvp-menu',
    'ucapan-btn': 'ucapan-menu',
    'contact-btn': 'contact-menu',
    'kehadiran-btn': 'rsvp-menu',
    'btn-hadir': 'success-menu'
    // Add other button-to-menu mappings here
};

// Function to toggle a menu open/close
function toggleMenu(menuId, event) {
    event.stopPropagation(); // Prevent click from propagating
    const menu = document.getElementById(menuId);

    if (menu.classList.contains('open')) {
        menu.classList.remove('open'); // Close the menu
    } else {
        // Close all other menus first
        closeAllMenus();
        menu.classList.add('open'); // Open the menu
    }
}

// Function to close all menus
function closeAllMenus() {
    for (const menuId of Object.values(toggleButtons)) {
        const menu = document.getElementById(menuId);
        if (menu.classList.contains('open')) {
            menu.classList.remove('open'); // Close the menu
        }
    }
}

// Add click event listeners to all toggle buttons
for (const [buttonId, menuId] of Object.entries(toggleButtons)) {
    const button = document.getElementById(buttonId);
    button.addEventListener('click', (event) => toggleMenu(menuId, event));
}

// Add a global click handler to close all menus when clicking outside
document.addEventListener('click', () => closeAllMenus());

// Prevent clicks within menus from closing them
for (const menuId of Object.values(toggleButtons)) {
    const menu = document.getElementById(menuId);
    menu.addEventListener('click', (event) => event.stopPropagation());
}

// Function to close a specific menu
function closeMenu(menuId) {
    const menu = document.getElementById(menuId);
    if (menu.classList.contains('open')) {
        menu.classList.remove('open'); // Close the menu
    }
}

// Add event listener for the close button inside the ucapan menu
const closeButton = document.querySelector('#ucapan-menu .tutup');
if (closeButton) {
    closeButton.addEventListener('click', (event) => {
        event.stopPropagation(); // Prevent this from propagating and triggering other closures
        closeMenu('ucapan-menu'); // Close the specific menu
    });
}

// Function to open RSVP
const kehadiranBtn = document.getElementById("kehadiran-btn");





/** =====================================================
 *  Handle Form
  ======================================================= */
document.getElementById("form-ucapan").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.querySelector('input[name="name"]').value;
    const message = document.querySelector('textarea[name="message"]').value;

    const formData = new FormData();
    formData.append("entry.217515546", name); // Your name entry
    formData.append("entry.2606285", message); // Your message entry

    fetch("https://docs.google.com/forms/d/e/1FAIpQLSea_JVA9rItxqnR0PSM0JXCRijCJlvHWt26WZo6OyO_6TIKWQ/formResponse", {
        method: "POST",
        mode: "no-cors",
        body: formData
    }).then(() => {
        showSuccessAlert("Terima Kasih Atas Ucapan ❤️");
        document.getElementById("form-ucapan").reset();
        closeMenu('ucapan-menu');
        setTimeout(() => {
            loadWishes(); // Reload updated wishes after delay
        }, 1500);
    }).catch(error => {
        console.error("Submission Error:", error);
    });
});
function showSuccessAlert(message = "Berjaya!") {
    const alertBox = document.createElement("div");
    alertBox.textContent = message;

    // Style it
    alertBox.style.position = "fixed";
    alertBox.style.top = "50%";
    alertBox.style.left = "50%";
    alertBox.style.transform = "translate(-50%, -50%)";
    alertBox.style.backgroundColor = "#4CAF50"; // Green
    alertBox.style.color = "white";
    alertBox.style.padding = "16px 30px";
    alertBox.style.borderRadius = "8px";
    alertBox.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.3)";
    alertBox.style.zIndex = "10000";
    alertBox.style.opacity = "1";
    alertBox.style.fontSize = "18px";
    alertBox.style.fontWeight = "600";
    alertBox.style.textAlign = "center";
    alertBox.style.maxWidth = "80%";
    alertBox.style.wordWrap = "break-word";
    alertBox.style.transition = "opacity 0.5s ease";

    document.body.appendChild(alertBox);

    // Fade out after 3 seconds
    setTimeout(() => {
        alertBox.style.opacity = "0";
        setTimeout(() => alertBox.remove(), 500);
    }, 3000);
}


// Function to load submitted wishes from Google Sheet
function loadWishes() {
    fetch("https://script.google.com/macros/s/AKfycbzQzclascH_e_KRUaBAEbBsjR36AxmQIGj7wG5XS49qlVV6X13Zwhh-1JaNfiXgA4w/exec")
        .then(response => response.json())
        .then(data => {
            const container = document.querySelector(".container-message .content");
            container.innerHTML = ""; // Clear existing wishes

            // Take last 10 entries only, then reverse to show newest first
            data.slice(-10).reverse().forEach(item => {
                const name = typeof item.name === "string" ? item.name.trim() : "Anonymous";
                const message = typeof item.message === "string" ? item.message.trim() : String(item.message || "").trim();

                if (message) {
                    const wishHTML = `
                        <p class="name">${name}</p>
                        <p class="message">${message}</p>
                    `;

                    const wrapper = document.createElement("div");
                    wrapper.classList.add("single-wish");
                    wrapper.innerHTML = wishHTML;

                    container.appendChild(wrapper);
                }
            });

        })
        .catch(error => {
            console.error("Failed to load wishes:", error);
        });
}




// Load wishes on page load
window.onload = loadWishes;



/** =====================================================
 *  Handle Kehadiran Count
  ======================================================= */
const formUrl = "https://docs.google.com/forms/d/e/1FAIpQLSeU9Eo5uP4-T1nJHxRyYkxx9M-nVehVd5rB_vFqmwvQoJGV0g/formResponse";
const rsvpEntryId = "entry.2146395516";
const nameEntryId = "entry.1329204581";
const jumlahEntryId = "entry.124023272";

function openNameModal() {
  document.getElementById("name-input").value = "";
  document.getElementById("jumlah-input").value = "";
  document.getElementById("name-error").textContent = "";
  document.getElementById("jumlah-error").textContent = "";
  document.getElementById("name-modal").style.display = "flex";
}

function closeNameModal() {
  document.getElementById("name-modal").style.display = "none";
}

function submitRSVP(choice, name, successMessage, iconClass, closeMenuId, jumlah) {
  const formData = new FormData();
  formData.append(rsvpEntryId, choice);

  if (name) {
    formData.append(nameEntryId, name);
  }

  if (jumlah) {
    formData.append(jumlahEntryId, jumlah);
  }

  fetch(formUrl, {
    method: 'POST',
    mode: 'no-cors',
    body: formData
  }).then(() => {
    const el = document.getElementById("success-menu");
    el.innerHTML = `<div class='success-message'><i class='${iconClass}'></i><p>${successMessage}</p></div>`;
    el.classList.add("open");

    if (closeMenuId) closeMenu(closeMenuId);
    localStorage.setItem("rsvpStatus", choice);
    if (name) localStorage.setItem("rsvpName", name);
    else localStorage.removeItem("rsvpName");
    if (jumlah) localStorage.setItem("rsvpJumlah", jumlah);
    closeNameModal();
  }).catch(err => {
    console.error("RSVP submission failed:", err);
    if (name) {
      document.getElementById("name-error").textContent = "Tidak Boleh RSVP.";
    } else {
      alert("Tidak Boleh RSVP.");
    }
  });
}

document.getElementById("btn-hadir").onclick = () => {
  openNameModal();
};

document.getElementById("btn-tidak-hadir").onclick = () => {
  const choice = "Tidak Hadir";
  const successMsg = "Terima kasih, Ada rezeki kita bertemu.";
  const icon = 'bx bxs-sad';
  submitRSVP(choice, "", successMsg, icon, 'rsvp-menu');
};

document.getElementById("name-submit").onclick = () => {
  const name = document.getElementById("name-input").value.trim();
  const jumlah = document.getElementById("jumlah-input").value.trim();

  let isValid = true;

  if (!name) {
    document.getElementById("name-error").textContent = "Nama diperlukan.";
    isValid = false;
  } else {
    document.getElementById("name-error").textContent = "";
  }

  if (!jumlah || isNaN(jumlah) || parseInt(jumlah) < 1) {
    document.getElementById("jumlah-error").textContent = "Jumlah sah diperlukan.";
    isValid = false;
  } else {
    document.getElementById("jumlah-error").textContent = "";
  }

  if (!isValid) return;

  const choice = "Hadir";
  const successMsg = `Terima Kasih. Kami menantikan kedatangan Anda (${jumlah} orang), ${name}!`;
  const icon = 'bx bxs-wink-smile';

  submitRSVP(choice, name, successMsg, icon, 'rsvp-menu', jumlah);
};

document.getElementById("name-cancel").onclick = closeNameModal;

document.addEventListener("DOMContentLoaded", () => {
  const status = localStorage.getItem("rsvpStatus");
  const name = localStorage.getItem("rsvpName");
  const jumlah = localStorage.getItem("rsvpJumlah");

  if (status) {
    let msg = "";
    let icon = "";
    if (status === "Hadir" && name) {
      msg = `Anda (${name}) telah RSVP: Hadir (${jumlah || 1} orang)`;
      icon = 'bx bxs-wink-smile';
    } else if (status === "Tidak Hadir") {
      msg = "Anda telah RSVP: Tidak Hadir";
      icon = 'bx bxs-sad';
    }
    const el = document.getElementById("success-menu");
    el.innerHTML = `<div class='success-message'><i class='${icon}'></i><p>${msg}</p></div>`;
    el.classList.add("open");

    setTimeout(() => {
    el.classList.remove("open");
    el.innerHTML = "";
    }, addGoogleCalendar);
  }



});







