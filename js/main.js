// Declare main variables
let settingsBtn = document.querySelector(".settings-box .gear");
const colorsList = document.querySelectorAll(
  ".settings-box .settings-container .options-box ul li",
);
let landingPage = document.querySelector(".landing-page");
const imagesArray = ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg"];
let backgroundInterval;

// Local storage stuff
let backgroundOption = true;

if (localStorage.getItem("background_random")) {
  if (localStorage.getItem("background_random") === "true") {
    backgroundOption = true;
    document
      .querySelector(".settings-box .settings-container .options-box .yes")
      .classList.add("active");
  } else {
    backgroundOption = false;
    document
      .querySelector(".settings-box .settings-container .options-box .no")
      .classList.add("active");
  }
}

if (localStorage.getItem("main_color")) {
  document.documentElement.style.setProperty(
    "--main-color",
    localStorage.getItem("main_color"),
  );

  colorsList.forEach((li) => {
    li.classList.remove("active");
    if (li.dataset.color === localStorage.getItem("main_color")) {
      li.classList.add("active");
    }
  });
} else {
  localStorage.setItem(
    "main_color",
    getComputedStyle(document.documentElement).getPropertyValue("--main-color"),
  );
}

// Toggle settings box
settingsBtn.onclick = () => {
  document.querySelector(".settings-box").classList.toggle("open");
  document
    .querySelector(".settings-box .gear .fa-gear")
    .classList.toggle("fa-spin");
};

// Change main color from settings box
colorsList.forEach((li) => {
  li.addEventListener("click", (e) => {
    document.documentElement.style.setProperty(
      "--main-color",
      e.target.dataset.color,
    );
    localStorage.setItem("main_color", e.target.dataset.color);

    colorsList.forEach((li) => {
      li.classList.remove("active");
    });

    e.target.classList.add("active");
  });
});

let backgroundSpans = document.querySelectorAll(
  ".settings-box .settings-container .options-box span",
);

backgroundSpans.forEach((span) => {
  span.addEventListener("click", (e) => {
    backgroundSpans.forEach((s) => s.classList.remove("active"));
    e.target.classList.add("active");

    if (e.target.classList.contains("yes")) {
      backgroundOption = true;
      localStorage.setItem("background_random", true);

      if (!backgroundInterval) {
        backgroundInterval = setInterval(setRandomBackground, 10000);
      }
    } else {
      backgroundOption = false;
      clearInterval(backgroundInterval);
      backgroundInterval = null;
      localStorage.setItem("background_random", false);
    }
  });
});

if (backgroundOption === true) {
  backgroundInterval = setInterval(setRandomBackground, 10000);
}

function setRandomBackground() {
  let randomNumber = Math.floor(Math.random() * imagesArray.length);
  landingPage.style.backgroundImage =
    'url("imgs/' + imagesArray[randomNumber] + '")';
}

let ourSkills = document.querySelector(".our-skills");

window.onscroll = function () {
  if (window.scrollY >= ourSkills.offsetTop - 100) {
    let allSkills = document.querySelectorAll(
      ".our-skills .skill-box .skill-progress span",
    );

    allSkills.forEach((skill) => {
      skill.style.width = skill.dataset.width;
    });
  }
};

let galleryImages = document.querySelectorAll(".our-gallery .images-box img");

galleryImages.forEach((img) => {
  img.addEventListener("click", (e) => {
    let overlay = document.createElement("div");
    overlay.className = "popup-overlay";
    document.body.appendChild(overlay);

    let popupBox = document.createElement("div");
    popupBox.className = "popup-box";
    document.body.appendChild(popupBox);

    let popupImage = document.createElement("img");
    popupImage.src = img.src;
    popupBox.appendChild(popupImage);

    let closeButton = document.createElement("span");
    closeButton.className = "close-button";
    closeButton.appendChild(document.createTextNode("X"));
    popupBox.appendChild(closeButton);

    closeButton.addEventListener("click", (e) => {
      document.querySelector(".popup-overlay").remove();
      document.querySelector(".popup-box").remove();
    });
  });
});
