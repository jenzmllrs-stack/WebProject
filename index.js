const loginScreen =
document.getElementById("login-screen");

const website =
document.getElementById("website");

website.style.display = "none";

function registerUser(){

  const username =
  document.getElementById("username").value;

  const password =
  document.getElementById("password").value;

  if(username === "" || password === ""){

    alert("Please Fill All Fields");

    return;

  }

  localStorage.setItem("tourUser", username);

  localStorage.setItem("tourPass", password);

  alert("Registered Successfully");

}

function login(){

  const username =
  document.getElementById("username").value;

  const password =
  document.getElementById("password").value;

  const savedUser =
  localStorage.getItem("tourUser");

  const savedPass =
  localStorage.getItem("tourPass");

  if(username === savedUser &&
     password === savedPass){

      loginScreen.style.display = "none";

      website.style.display = "flex";

  }

  else{

    alert("Wrong Username or Password");
  }
}

const sections = document.querySelectorAll(".section");

const sectionOrder = {
  home:    0,
  about:   1,
  tourist: 2,
  map: 3,
 "travel-info": 4,
  bookings: 5
};

let currentSection = "home";

function showSection(sectionId){

  if(sectionId === currentSection){
    return;
  }

  const current = document.getElementById(currentSection);

  const next = document.getElementById(sectionId);

  sections.forEach(section => {

    section.classList.remove(
      "active",
      "exit-left",
      "exit-right",
      "enter-left",
      "enter-right"
    );

  });

  if(sectionOrder[sectionId] > sectionOrder[currentSection]){

    current.classList.add("exit-left");

    next.classList.add("enter-right");

  }

  else{

    current.classList.add("exit-right");

    next.classList.add("enter-left");

  }

  next.classList.add("active");

  if (sectionId === "map" && !mapInitialized) {
    setTimeout(initMap, 50);
  }

  currentSection = sectionId;

}

let currentPlace = "";

let bookedPlaces = [];

function openPopup(title, image, desc){

  currentPlace = title;

  document
  .getElementById("popup")
  .classList.add("show");

  document
  .getElementById("popup-title")
  .innerText = title;

  document
  .getElementById("popup-img")
  .src = image;

  document
  .getElementById("popup-desc")
  .innerText = desc;

  document
  .getElementById("popup-desc")
  .style.display = "block";

  document
  .getElementById("booking-form")
  .classList.remove("show");

  const bookBtn =
  document.querySelector(".book-btn");

  if(bookedPlaces.includes(title)){

    bookBtn.innerText = "BOOKED";

    bookBtn.classList.add("booked");

  }

  else{

    bookBtn.innerText = "Book Now";

    bookBtn.classList.remove("booked");

  }

}

function closePopup(){

  document
  .getElementById("popup")
  .classList.remove("show");

}

document
.querySelector(".book-btn")
.addEventListener("click", function(){


  if(bookedPlaces.includes(currentPlace)){
    return;
  }

  document
  .getElementById("popup-desc")
  .style.display = "none";

  document
  .getElementById("booking-form")
  .classList.add("show");

});

function submitBooking(){

  const fullname =
  document.getElementById("fullname").value;

  const travelDate =
  document.getElementById("travel-date").value;

  const guests =
  document.getElementById("guests").value;

  if(
    fullname  === "" ||
    travelDate === ""
  ){

    alert(
      "Please fill up all required fields."
    );

    return;

  }

  bookedPlaces.push(currentPlace);
  displayBookings();
  const bookBtn =
  document.querySelector(".book-btn");

  bookBtn.innerText = "BOOKED";

  bookBtn.classList.add("booked");


  document
  .getElementById("booking-form")
  .classList.remove("show");

  document
  .getElementById("popup-desc")
  .style.display = "block";

  alert(
    "Booking Confirmed for " +
    currentPlace + "!"
  );

  document.getElementById("fullname").value = "";

  document.getElementById("travel-date").value = "";

  document.getElementById("guests").value = "";

}

let mapInitialized = false;

const touristSpots = [

  ["Boracay",
  11.9674,
  121.9248,
  "White sand beach paradise",
  "World-famous for its powdery white sand beaches, crystal-clear waters, exciting water activities, and vibrant nightlife.",
  "boracay.jpg"],

  ["Chocolate Hills",
  9.7995,
  124.0694,
  "Famous hills in Bohol",
  "One of the Philippines most iconic natural attractions featuring over a thousand uniquely shaped hills in Bohol.",
  "Chocolate Hills.png"],

  ["Mayon Volcano",
  13.2543,
  123.6856,
  "Perfect cone volcano",
  "Famous for its nearly perfect cone shape, scenic landscapes, and thrilling outdoor adventures in Albay.",
  "Mayon.avif"],

  ["El Nido",
  11.1784,
  119.3914,
  "Beautiful beaches and lagoons",
  "A paradise in Palawan with stunning lagoons, limestone cliffs, white sand beaches, and unforgettable island hopping.",
  "El Nidoo.jpg"],

  ["Banaue Rice Terraces",
  16.9147,
  121.0584,
  "Historic rice terraces",
  "A UNESCO-recognized cultural treasure built by Ifugao ancestors thousands of years ago in Ifugao province.",
  "Banaue Rice Terraces.avif"],

  ["Intramuros",
  14.5893,
  120.9743,
  "Historic Spanish-era city",
  "The famous walled city in Manila filled with Spanish-era architecture, historical landmarks, and cultural heritage.",
  "Intramuros.webp"],

  ["Siargao",
  9.8482,
  126.0458,
  "Surfing capital of PH",
  "The surfing capital of the Philippines, known for its beautiful beaches, clear waters, and relaxing tropical atmosphere.",
  "Siargao.jpg"],

  ["Vigan",
  17.5747,
  120.3869,
  "Historic Spanish town",
  "A heritage city famous for its preserved Spanish colonial houses, cobblestone streets, and rich Filipino culture.",
  "Vigan.webp"],

  ["Taal Volcano",
  14.0116,
  120.9946,
  "Famous volcano lake view",
  "One of the worlds smallest active volcanoes, beautifully surrounded by the peaceful Taal Lake in Batangas.",
  "Taal.webp"],

  ["Tagaytay",
  14.1117,
  120.9624,
  "Cool weather and scenery",
  "Enjoy Tagaytay's cool climate, delicious local food, and stunning panoramic views of Taal Volcano.",
  "Tagaytay.jpg"],

  ["Hundred Islands",
  16.1827,
  119.9963,
  "Beautiful island formations",
  "A national park in Pangasinan offering exciting island hopping, swimming spots, and breathtaking ocean views.",
  "Hundred Islands.webp"],

  ["Puerto Princesa Underground River",
  10.1952,
  118.8897,
  "World-famous cave river",
  "One of the New 7 Wonders of Nature — an unforgettable underground river adventure with spectacular rock formations.",
  "underground-river-tour-puerto-princesa-.jpg"],

  ["Mount Apo",
  6.9879,
  125.2710,
  "Highest mountain in PH",
  "The highest mountain in the Philippines, offering breathtaking views, rich biodiversity, and exciting hiking adventures.",
  "Mount Apo.jpg"],

  ["Sagada",
  17.0847,
  120.9021,
  "Mountain caves and views",
  "A peaceful mountain town in Mountain Province famous for its hanging coffins, caves, waterfalls, and sunrise views.",
  "Sagada.jpg"],

  ["Kawasan Falls",
  9.8156,
  123.3685,
  "Beaches and waterfalls",
  "Famous for its refreshing turquoise waters, Kawasan Falls in Cebu is a top spot for swimming and canyoneering.",
  "Kawasan Falls.jpg"],

  ["Burnham Park",
  16.4108,
  120.5983,
  "Summer capital of PH",
  "A relaxing destination in Baguio City perfect for boating, biking, picnics, and enjoying the cool mountain weather.",
  "Burnham Park.jpg"]

];

function initMap() {

  if (mapInitialized) return;

  mapInitialized = true;

  const map = L.map("ph-map", {

    center: [12.8797, 121.7740],
    zoom: 6

  });

  L.tileLayer(

    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",

    {
      attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',

      maxZoom: 18
    }

  ).addTo(map);

  const goldIcon = L.divIcon({

    className: "",

    html: `

      <div style="
        width:30px;
        height:30px;
        background:#f5c842;
        border:3px solid #0a1628;
        border-radius:50% 50% 50% 0;
        transform:rotate(-45deg);
        box-shadow:0 3px 10px rgba(0,0,0,0.5);
      "></div>

    `,

    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -32]

  });

  touristSpots.forEach(([name, lat, lng, short, desc, img]) => {

    const marker = L.marker(

      [lat, lng],

      {
        icon: goldIcon
      }

    ).addTo(map);

    const popupHTML = `

      <strong>
        📍 ${name}
      </strong>

      <em style="
      color:rgba(255,255,255,0.6);
      font-size:12px;">

        ${short}

      </em>

      <br>

      <span style="
      font-size:12px;
      color:rgba(255,255,255,0.8);">

        ${desc}

      </span>

      <br>

      <button
      class="map-popup-btn"

      onclick="openPopupFromMap(
      '${name}',
      '${img}',
      '${desc.replace(/'/g,'\\\'')}'
      )">

        View Details

      </button>

    `;

    marker.bindPopup(popupHTML, {
      maxWidth: 240
    });

  });

}

function openPopupFromMap(title, image, desc) {

  openPopup(title, image, desc);

}
function logout(){

  document.getElementById(
  "login-screen"
  ).style.display = "flex";

  document.getElementById(
  "website"
  ).style.display = "none";

}

function logout(){

  loginScreen.style.display = "flex";

  website.style.display = "none";

  document.getElementById("username").value = "";

  document.getElementById("password").value = "";

}

function displayBookings(){

  const bookingList =
  document.getElementById("booking-list");

  bookingList.innerHTML = "";

  if(bookedPlaces.length === 0){

    bookingList.innerHTML = `
      <div class="travel-card">
        <p>No bookings yet.</p>
      </div>
    `;

    return;

  }

  bookedPlaces.forEach((place, index) => {

    let image = "";

    if(place === "Boracay"){
      image = "boracay.jpg";
    }

    else if(place === "Chocolate Hills"){
      image = "Chocolate Hills.png";
    }

    else if(place === "Mayon Volcano"){
      image = "Mayon.avif";
    }

    else if(place === "El Nido"){
      image = "El Nidoo.jpg";
    }

    else if(place === "Banaue Rice Terraces"){
      image = "Banaue Rice Terraces.avif";
    }

    else if(place === "Intramuros"){
      image = "Intramuros.webp";
    }

    else if(place === "Siargao"){
      image = "Siargao.jpg";
    }

    else if(place === "Vigan"){
      image = "Vigan.webp";
    }

    else if(place === "Taal Volcano"){
      image = "Taal.webp";
    }

    else if(place === "Tagaytay"){
      image = "Tagaytay.jpg";
    }

    else if(place === "Hundred Islands National Park"){
      image = "Hundred Islands.webp";
    }

    else if(place === "Puerto Princesa Underground River"){
      image =
      "underground-river-tour-puerto-princesa-.jpg";
    }

    else if(place === "Mount Apo"){
      image = "Mount Apo.jpg";
    }

    else if(place === "Sagada"){
      image = "Sagada.jpg";
    }

    else if(place === "Kawasan Falls"){
      image = "Kawasan Falls.jpg";
    }

    else if(place === "Burnham Park"){
      image = "Burnham Park.jpg";
    }

    bookingList.innerHTML += `

      <div class="booking-card">

        <img
        src="${image}"
        class="booking-image">

        <div class="booking-info">

          <h3>${place}</h3>

          <button
          class="submit-booking"
          onclick="cancelBooking(${index})">

            Cancel Booking

          </button>

        </div>

      </div>

    `;

  });

}

  bookedPlaces.forEach((place, index) => {

    bookingList.innerHTML += `

      <div class="travel-card">

        <h3>${place}</h3>

        <button
        class="submit-booking"
        onclick="cancelBooking(${index})">

          Cancel Booking

        </button>

      </div>

    `;

  });


function cancelBooking(index){

  bookedPlaces.splice(index, 1);

  displayBookings();

  alert("Booking Cancelled");

}