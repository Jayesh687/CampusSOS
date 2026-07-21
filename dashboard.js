/* ====================================
   ELEMENTS
==================================== */

const sosBtn =
  document.getElementById(
    "dashboardSOS"
  );

const message =
  document.getElementById(
    "message"
  );

const locationBox =
  document.getElementById(
    "locationBox"
  );

const historyList =
  document.getElementById(
    "historyList"
  );

/* ====================================
   SAVE CONTACTS
==================================== */

const saveBtn =
  document.getElementById(
    "saveContacts"
  );

saveBtn.addEventListener("click", () => {

  const contact1 =
    document.getElementById(
      "contact1"
    ).value;

  const contact2 =
    document.getElementById(
      "contact2"
    ).value;

  const contact3 =
    document.getElementById(
      "contact3"
    ).value;

  /* Save To Browser Storage */

  localStorage.setItem(
    "parentContact",
    contact1
  );

  localStorage.setItem(
    "wardenContact",
    contact2
  );

  localStorage.setItem(
    "securityContact",
    contact3
  );

  alert(
    "✅ Emergency contacts saved!"
  );

});

/* ====================================
   SOS BUTTON
==================================== */

sosBtn.addEventListener("click", () => {

  message.innerHTML =
    "📡 Fetching your location...";

  sosBtn.innerHTML =
    "PROCESSING...";

  /* Check GPS */

  if (navigator.geolocation) {

    navigator.geolocation.getCurrentPosition(

      (position) => {

        const lat =
          position.coords.latitude;

        const lng =
          position.coords.longitude;

        /* Get Saved Contacts */

        const parent =
          localStorage.getItem(
            "parentContact"
          );

        const warden =
          localStorage.getItem(
            "wardenContact"
          );

        const security =
          localStorage.getItem(
            "securityContact"
          );

        /* Fake SMS Simulation */

        console.log(
          "🚨 SMS Sent To:",
          parent,
          warden,
          security
        );
        /* SEND DATA TO BACKEND */

fetch("http://localhost:3000/sos", {

  method: "POST",

  headers: {

    "Content-Type":
      "application/json"

  },

  body: JSON.stringify({

    latitude: lat,

    longitude: lng,

    parentContact: parent,

    wardenContact: warden,

    securityContact: security,

    time:
      new Date().toLocaleString()

  })

})
.then((response) =>
  response.json()
)
.then((data) => {

  console.log(
    "✅ Backend Response:",
    data
  );

})
.catch((error) => {

  console.log(
    "❌ Backend Error:",
    error
  );

});

        /* Success UI */

        message.innerHTML =
          "🚨 Emergency Alert Sent Successfully";

        sosBtn.innerHTML =
          "🚨 ALERT SENT";

        /* Location Card */

        locationBox.innerHTML =

          `
          <div class="location-card">

            <h3>📍 Live Location</h3>

            <p>
              Latitude:
              ${lat}
            </p>

            <p>
              Longitude:
              ${lng}
            </p>

          </div>
          `;

        /* Create Emergency History */

        const time =
          new Date().toLocaleString();

        const historyItem =
          document.createElement("div");

        historyItem.classList.add(
          "history-item"
        );

        historyItem.innerHTML =

          `
          🚨 Emergency Alert Triggered
          <br><br>

          📍 ${lat}, ${lng}

          <br><br>

          ⏰ ${time}
          `;

        /* Add To Top */

        historyList.prepend(
          historyItem
        );

      },

      () => {

        message.innerHTML =
          "❌ GPS Permission Denied";

      }

    );

  } else {

    message.innerHTML =
      "❌ GPS not supported";

  }

});