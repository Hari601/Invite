const weddingDate = new Date("2027-05-08T11:45:00+05:30").getTime();
const pad = n => String(n).padStart(2, "0");
function updateCountdown(){
  const now = Date.now();
  let diff = Math.max(0, weddingDate - now);
  const days = Math.floor(diff / 86400000); diff %= 86400000;
  const hours = Math.floor(diff / 3600000); diff %= 3600000;
  const minutes = Math.floor(diff / 60000); diff %= 60000;
  const seconds = Math.floor(diff / 1000);
  document.getElementById("days").textContent = String(days).padStart(3,"0");
  document.getElementById("hours").textContent = pad(hours);
  document.getElementById("minutes").textContent = pad(minutes);
  document.getElementById("seconds").textContent = pad(seconds);
}
updateCountdown(); setInterval(updateCountdown, 1000);

let language = "en";
document.getElementById("languageToggle").addEventListener("click", () => {
  language = language === "en" ? "ml" : "en";
  document.documentElement.lang = language === "ml" ? "ml" : "en";
  document.body.classList.toggle("ml", language === "ml");
  document.querySelectorAll("[data-en][data-ml]").forEach(el => {
    el.textContent = el.dataset[language];
  });
  document.getElementById("languageToggle").textContent = language === "en" ? "മലയാളം" : "English";
});

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
document.querySelectorAll(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    lightboxImage.src = item.dataset.image;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});
function closeLightbox(){
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if(e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => { if(e.key === "Escape") closeLightbox(); });

document.getElementById("calendarButton").addEventListener("click", () => {
  const ics = [
    "BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Harikrishnan and Anaswara//Wedding//EN",
    "CALSCALE:GREGORIAN","BEGIN:VEVENT","UID:harikrishnan-anaswara-wedding-20270508@example.com",
    "DTSTAMP:20261203T000000Z","DTSTART:20270508T061500Z","DTEND:20270508T070000Z",
    "SUMMARY:Wedding of Harikrishnan and Anaswara",
    "LOCATION:Lavandis Convention Centre",
    "DESCRIPTION:Muhurtham between 11:45 AM and 12:30 PM. Venue directions: https://maps.app.goo.gl/K4EjAYaZ6h74fWW56",
    "END:VEVENT","BEGIN:VEVENT","UID:harikrishnan-anaswara-reception-20270509@example.com",
    "DTSTAMP:20261203T000000Z","DTSTART:20270509T113000Z",
    "SUMMARY:Wedding Reception - Harikrishnan and Anaswara",
    "DESCRIPTION:Reception from 5 PM onwards. Venue directions: https://maps.app.goo.gl/BwZ66PPgwx4yfPLp9",
    "END:VEVENT","END:VCALENDAR"
  ].join("\\r\\n");
  const blob = new Blob([ics], {type:"text/calendar;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = "Harikrishnan-Anaswara-Wedding.ics";
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
});
