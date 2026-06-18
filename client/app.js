// 🏠 Scroll to Estimator Section Smoothly
function scrollToEstimator() {
  const estimatorSection = document.getElementById("estimator");
  if (estimatorSection) {
    estimatorSection.scrollIntoView({ behavior: "smooth" });
  } else {
    console.error("Estimator section not found!");
  }
}

// 🚿 Get Number of Bathrooms
function getBathValue() {
  const uiBathrooms = document.getElementsByName("uiBathrooms");
  for (let i in uiBathrooms) {
    if (uiBathrooms[i].checked) {
      return parseInt(i) + 1;
    }
  }
  return -1; // Invalid Value
}

// 🛏️ Get Number of BHKs
function getBHKValue() {
  const uiBHK = document.getElementsByName("uiBHK");
  for (let i in uiBHK) {
    if (uiBHK[i].checked) {
      return parseInt(i) + 1;
    }
  }
  return -1; // Invalid Value
}

// 💰 Handle Estimate Button Click
function onClickedEstimatePrice() {
  console.log("Estimate price button clicked");

  const sqft = document.getElementById("uiSqft");
  const bhk = getBHKValue();
  const bathrooms = getBathValue();
  const location = document.getElementById("uiLocations");
  const estPrice = document.getElementById("uiEstimatedPrice");

  // 🌀 Show loading spinner
  estPrice.innerHTML = '<div class="loader"></div><p>Estimating...</p>';

  const url = "http://127.0.0.1:5000/predict_home_price";

  $.post(
    url,
    {
      total_sqft: parseFloat(sqft.value),
      bhk: bhk,
      bath: bathrooms,
      location: location.value,
    },
    function (data, status) {
      console.log("Response:", data);
      if (data && data.estimated_price) {
        // ✨ Fade-in animation for result
        estPrice.innerHTML = `<h2 class="fade-in">${data.estimated_price.toString()} Lakh</h2>`;
      } else {
        estPrice.innerHTML = `<h3 style="color:red;">Something went wrong!</h3>`;
      }
      console.log(status);
    }
  );
}

// 🌍 Load Location Names from Flask
function onPageLoad() {
  console.log("Document loaded...");
  const url = "http://127.0.0.1:5000/get_location_names";

  $.get(url, function (data, status) {
    console.log("Got response for get_location_names request");
    if (data && data.locations) {
      const uiLocations = document.getElementById("uiLocations");
      $("#uiLocations").empty();
      for (let i in data.locations) {
        const opt = new Option(data.locations[i]);
        $("#uiLocations").append(opt);
      }
    } else {
      console.error("Failed to load locations!");
    }
  });
}

window.onload = onPageLoad;
