let sideNav = document.querySelector(".sideNavMenu");
let openClose = document.querySelector(".open-close-icon");
let link = document.querySelectorAll(".links li");
let rowData = document.getElementById("rowData");
let searchSection = document.getElementById("searchContainer");
let load = document.querySelector(".loading");
let finalData = [];

searchByName("");
// SideNav
function openSideNav() {
  openClose.classList.remove("fa-align-justify");
  openClose.classList.add("fa-x");
  link.forEach((li) => {
    li.classList.add("animate__backInUp");
    li.classList.remove("animate__backInDown");
  });

  sideNav.style.left = "0px";
}

function closeSideNav() {
  openClose.classList.add("fa-align-justify");
  openClose.classList.remove("fa-x");
  link.forEach((li) => {
    li.classList.add("animate__backInDown");
    li.classList.remove("animate__backInUp");
  });

  sideNav.style.left = "-255px";
}
closeSideNav();
openClose.addEventListener("click", () => {
  if (sideNav.style.left === "-255px") {
    openSideNav();
  } else {
    closeSideNav();
  }
});

// home ,searsh

async function searchByName(term) {
  closeSideNav();
  rowData.innerHTML = ``;
  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${term}`
  );
  finalData = await response.json();
  finalData.meals ? displayMeal(finalData.meals) : displayMeal([]);
  load.classList.add("d-none");
}

async function searshFirstLetter(term) {
  closeSideNav();
  rowData.innerHTML = ``;
  term == "" ? (term = "a") : "";
  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?f=${term}`
  );
  finalData = await response.json();
  finalData.meals ? displayMeal(finalData.meals) : displayMeal([]);
  load.classList.add("d-none");
}

function displayMeal(meal) {
  let cartona = ``;

  for (let i = 0; i < meal.length; i++) {
    cartona += `<div class="col-md-3">
          <div class="meal position-relative overflow-hidden rounded-2" onclick ="MealDetails('${meal[i].idMeal}')">
            <img src="${meal[i].strMealThumb}" class="w-100 " alt="">
            <div class="layer-meal bg-white bg-opacity-50 position-absolute text-black d-flex align-items-center p-2 h-100 w-100">
              <h3>${meal[i].strMeal}</h3>
            </div>
          </div>
        </div>`;
  }
  rowData.innerHTML = cartona;
}

function showInputs() {
  closeSideNav();
  searchSection.innerHTML = `  
    <div class="row py-4">
      <div class="col-md-6">
        <input type="text" onkeydown="searchByName(this.value)" class="form-control text-white bg-transparent" placeholder="Searsh By Name">
      </div>
      <div class="col-md-6">
        <input type="text" onkeydown="searshFirstLetter(this.value)" class="form-control text-white bg-transparent" maxlength="1" placeholder="Searsh By First letter">
      </div>
    </div>`;

  rowData.innerHTML = "";
}

// categories

async function getCategories() {
  closeSideNav();
  rowData.innerHTML = ``;

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/categories.php`
  );
  finalData = await response.json();

  displayCategories(finalData.categories);
  load.classList.add("d-none");
}

function displayCategories(cat) {
  searchSection.innerHTML = ``;
  let cartona = ``;

  for (let i = 0; i < cat.length; i++) {
    cartona += `<div class="col-md-3">
          <div onclick="categoriesDetails('${
            cat[i].strCategory
          }')" class="meal position-relative overflow-hidden rounded-2">
            <img src="${cat[i].strCategoryThumb}" class="w-100 " alt="${
      cat[i].strCategory
    }">
            <div class="layer-meal bg-white bg-opacity-50 position-absolute text-black  text-center p-2 h-100 w-100">
              <h3>${cat[i].strCategory}</h3>
              <p>${cat[i].strCategoryDescription
                .split(" ")
                .slice(0, 18)
                .join(" ")}</p>
            </div>
          </div>
        </div>`;
  }
  rowData.innerHTML = cartona;
}

// Area

async function getArea() {
  closeSideNav();
  rowData.innerHTML = ``;

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/list.php?a=list`
  );
  finalData = await response.json();
  displayArea(finalData.meals);
  load.classList.add("d-none");
}

function displayArea(are) {
  searchSection.innerHTML = ``;
  let cartona = ``;

  for (let i = 0; i < are.length; i++) {
    cartona += `
        <div class="col-md-3">
            <div onclick="areaDetails('${are[i].strArea}')" class="text-center rounded-2">
                <i class="fa-solid fa-house-laptop fa-4x"></i>
                <h3>${are[i].strArea}</h3>
            </div>
        </div>`;
  }
  rowData.innerHTML = cartona;
}

// Ingredients

async function getIngredients() {
  closeSideNav();
  rowData.innerHTML = ``;

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/list.php?i=list`
  );
  finalData = await response.json();
  displayIngredients(finalData.meals.slice(0, 20));
  load.classList.add("d-none");
}

function displayIngredients(ingred) {
  searchSection.innerHTML = ``;
  let cartona = ``;

  for (let i = 0; i < ingred.length; i++) {
    cartona += `
        <div class="col-md-3">
            <div onclick ="ingredientsDetails('${
              ingred[i].strIngredient
            }')" class="text-center rounded-2 ingredien">
                <img src="${ingred[i].strThumb}" class="w-100 " alt="${ingred[
      i
    ].strDescription
      .split(" ")
      .slice(0, 8)
      .join(" ")}">
                <h3>${ingred[i].strIngredient}</h3>
                <p>${ingred[i].strDescription
                  .split(" ")
                  .slice(0, 20)
                  .join(" ")}</p>
            </div>
        </div>`;
  }
  rowData.innerHTML = cartona;
}

// Deatils

async function MealDetails(mealId) {
  closeSideNav();
  rowData.innerHTML = ``;

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
  );
  finalData = await response.json();

  displayMealDetailes(finalData.meals[0]);
  load.classList.add("d-none");
}

async function categoriesDetails(category) {
  closeSideNav();
  rowData.innerHTML = ``;

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
  );
  finalData = await response.json();

  displayMeal(finalData.meals);
  load.classList.add("d-none");
}

async function areaDetails(area) {
  closeSideNav();
  rowData.innerHTML = ``;

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
  );
  finalData = await response.json();

  displayMeal(finalData.meals);
  load.classList.add("d-none");
}

async function ingredientsDetails(ingredient) {
  closeSideNav();
  rowData.innerHTML = ``;

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
  );
  finalData = await response.json();

  displayMeal(finalData.meals);
  load.classList.add("d-none");
}

function displayMealDetailes(meal) {
  rowData.innerHTML = ``;

  let recipe = ``;

  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      recipe += `<li class="alert alert-info m-2 p-1">${
        meal[`strMeasure${i}`]
      } ${meal[`strIngredient${i}`]}</li>`;
    }
  }

  let tags = meal.strTags?.split(",");

  if (!tags) tags = [];

  let tagStr = ``;

  for (let i = 0; i < tags.length; i++) {
    tagStr = `<li class="alert alert-danger m-2 p-1">${tags[i]}</li>`;
  }

  cartona = `
    <div class="col-md-4">
        <img src="${meal.strMealThumb}" class="w-100 rounded-3" alt="${meal.strMeal}">
        <h2 class="mt-2">${meal.strMeal}</h2>
    </div>
    <div class="col-md-8">
      <h2>Instructions</h2>
      <p>${meal.strInstructions}</p>
      <h3>Area :${meal.strArea}</h3>
      <h3>Category :${meal.strCategory}</h3>
      <h3>Recipes :</h3>
      <ul class="list-unstyled d-flex g-3 flex-wrap">
        ${recipe}
      </ul>
      <h3>Tags :</h3>
      <ul class="list-unstyled d-flex g-3 flex-wrap">
        ${tagStr}
      </ul>

        <a href="${meal.strSource}" target="_blank" class="btn btn-success"> Source </a>
        <a href="${meal.strYoutube}" target="_blank" class="btn btn-danger"> Youtube </a>

    </div>`;
  rowData.innerHTML = cartona;
}

// Contacts

function showContacts() {
  searchSection.innerHTML = ``;
  closeSideNav();
  rowData.innerHTML = `<div class="contact min-vh-100 d-flex justify-content-center align-items-center">
    <div class="container w-75 text-center">
        <div class="row g-4">
            <div class="col-md-6">
                <input id="nameInput" onkeyup="inputsValidation()" type="text" class="form-control" placeholder="Enter Your Name">
                <div id="nameAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Special characters and numbers not allowed
                </div>
            </div>
            <div class="col-md-6">
                <input id="emailInput" onkeyup="inputsValidation()" type="email" class="form-control " placeholder="Enter Your Email">
                <div id="emailAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Email not valid *exemple@yyy.zzz
                </div>
            </div>
            <div class="col-md-6">
                <input id="phoneInput" onkeyup="inputsValidation()" type="text" class="form-control " placeholder="Enter Your Phone">
                <div id="phoneAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid Phone Number
                </div>
            </div>
            <div class="col-md-6">
                <input id="ageInput" onkeyup="inputsValidation()" type="number" class="form-control " placeholder="Enter Your Age">
                <div id="ageAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid age
                </div>
            </div>
            <div class="col-md-6">
                <input  id="passwordInput" onkeyup="inputsValidation()" type="password" class="form-control " placeholder="Enter Your Password">
                <div id="passwordAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid password *Minimum eight characters, at least one letter and one number:*
                </div>
            </div>
            <div class="col-md-6">
                <input  id="repasswordInput" onkeyup="inputsValidation()" type="password" class="form-control " placeholder="Repassword">
                <div id="repasswordAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid repassword 
                </div>
            </div>
        </div>
        <button id="submitBtn" disabled class="btn btn-outline-danger px-2 mt-3">Submit</button>
    </div>
</div> `;
  submitBtn = document.getElementById("submitBtn");

  document.getElementById("nameInput").addEventListener("focus", () => {
    nameInputTouched = true;
  });

  document.getElementById("emailInput").addEventListener("focus", () => {
    emailInputTouched = true;
  });

  document.getElementById("phoneInput").addEventListener("focus", () => {
    phoneInputTouched = true;
  });

  document.getElementById("ageInput").addEventListener("focus", () => {
    ageInputTouched = true;
  });

  document.getElementById("passwordInput").addEventListener("focus", () => {
    passwordInputTouched = true;
  });

  document.getElementById("repasswordInput").addEventListener("focus", () => {
    repasswordInputTouched = true;
  });
}

let nameInputTouched = false;
let emailInputTouched = false;
let phoneInputTouched = false;
let ageInputTouched = false;
let passwordInputTouched = false;
let repasswordInputTouched = false;

function inputsValidation() {
  if (nameInputTouched) {
    if (nameValidation()) {
      document
        .getElementById("nameAlert")
        .classList.replace("d-block", "d-none");
    } else {
      document
        .getElementById("nameAlert")
        .classList.replace("d-none", "d-block");
    }
  }
  if (emailInputTouched) {
    if (emailValidation()) {
      document
        .getElementById("emailAlert")
        .classList.replace("d-block", "d-none");
    } else {
      document
        .getElementById("emailAlert")
        .classList.replace("d-none", "d-block");
    }
  }

  if (phoneInputTouched) {
    if (phoneValidation()) {
      document
        .getElementById("phoneAlert")
        .classList.replace("d-block", "d-none");
    } else {
      document
        .getElementById("phoneAlert")
        .classList.replace("d-none", "d-block");
    }
  }

  if (ageInputTouched) {
    if (ageValidation()) {
      document
        .getElementById("ageAlert")
        .classList.replace("d-block", "d-none");
    } else {
      document
        .getElementById("ageAlert")
        .classList.replace("d-none", "d-block");
    }
  }

  if (passwordInputTouched) {
    if (passwordValidation()) {
      document
        .getElementById("passwordAlert")
        .classList.replace("d-block", "d-none");
    } else {
      document
        .getElementById("passwordAlert")
        .classList.replace("d-none", "d-block");
    }
  }
  if (repasswordInputTouched) {
    if (repasswordValidation()) {
      document
        .getElementById("repasswordAlert")
        .classList.replace("d-block", "d-none");
    } else {
      document
        .getElementById("repasswordAlert")
        .classList.replace("d-none", "d-block");
    }
  }

  if (
    nameValidation() &&
    emailValidation() &&
    phoneValidation() &&
    ageValidation() &&
    passwordValidation() &&
    repasswordValidation()
  ) {
    submitBtn.removeAttribute("disabled");
  } else {
    submitBtn.setAttribute("disabled", true);
  }
}

function nameValidation() {
  return /^[a-zA-Z ]+$/.test(document.getElementById("nameInput").value);
}

function emailValidation() {
  return /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(
    document.getElementById("emailInput").value
  );
}

function phoneValidation() {
  return /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(
    document.getElementById("phoneInput").value
  );
}

function ageValidation() {
  return /^(0?[1-9]|[1-9][0-9]|[1][1-9][1-9]|200)$/.test(
    document.getElementById("ageInput").value
  );
}

function passwordValidation() {
  return /^(?=.*\d)(?=.*[a-z])[0-9a-zA-Z]{8,}$/.test(
    document.getElementById("passwordInput").value
  );
}

function repasswordValidation() {
  return (
    document.getElementById("repasswordInput").value ==
    document.getElementById("passwordInput").value
  );
}
