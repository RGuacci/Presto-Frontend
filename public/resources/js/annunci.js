// Catture

let mobileIcon = document.querySelector(".mobileIcon");
let mainNavbar = document.querySelector("#mainNavbar");
let firstSpan = document.querySelector("#firstSpan");
let secondSpan = document.querySelector("#secondSpan");
let thirdSpan = document.querySelector("#thirdSpan");
let pToIntersect = document.querySelector("#pToIntersect");
let columns = document.querySelectorAll(".colCustom");
let icons = document.querySelectorAll(".iconsCustom");
let buttonMoon = document.querySelector("#buttonMoon");
let iconTheme = buttonMoon.querySelector("i");

//Evento icona navbar
let confirm = false;

mobileIcon.addEventListener("click", () => {
  if (confirm == false) {
    mobileIcon.style.transform = "rotate(360deg)";
    confirm = true;
  } else {
    mobileIcon.style.transform = "rotate(-360deg)";
    confirm = false;
  }
});

//Evento scroll della navbar
window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    mainNavbar.classList.add("navbarScroll");
  } else {
    mainNavbar.classList.remove("navbarScroll");
  }
});

//Light Mode

if (localStorage.getItem("theme") == "light") {
  document.body.classList.add("lightMode");

  iconTheme.classList.remove("fa-moon");
  iconTheme.classList.add("fa-sun");
}

buttonMoon.addEventListener("click", () => {
  document.body.classList.toggle("lightMode");

  if (document.body.classList.contains("lightMode")) {
    localStorage.setItem("theme", "light");

    iconTheme.classList.remove("fa-moon");
    iconTheme.classList.add("fa-sun");
  } else {
    localStorage.setItem("theme", "dark");

    iconTheme.classList.remove("fa-sun");
    iconTheme.classList.add("fa-moon");
  }
});
// JSON E Filtri
fetch("/public/data/annunci_gaming_img.json")
  .then((response) => response.json())
  .then((data) => {
    let categoryWrapper = document.querySelector("#categoryWrapper");
    let cardsWrapper = document.querySelector("#cardsWrapper");

    let priceInput = document.querySelector("#priceInput");
    let incrementNumber = document.querySelector("#incrementNumber");

    let wordInput = document.querySelector("#wordInput");

    // CREO LE CATEGORIE
    function setCategoryFilter() {
      let categories = data.map((annuncio) => annuncio.category);
      let uniqueCategories = [];

      categories.forEach((categoria) => {
        if (!uniqueCategories.includes(categoria)) {
          uniqueCategories.push(categoria);
        }
      });

      uniqueCategories.forEach((categoria) => {
        let div = document.createElement("div");
        div.classList.add("form-check");

        div.innerHTML = `
          <input 
            class="form-check-input" 
            type="radio" 
            name="categoryFilter" 
            id="${categoria.replaceAll(" ", "-")}"
            value="${categoria}"
          >

          <label class="form-check-label" for="${categoria.replaceAll(" ", "-")}">
            ${categoria}
          </label>
        `;

        categoryWrapper.appendChild(div);
      });
    }

    // MOSTRO LE CARD
    function showCards(array) {
      cardsWrapper.innerHTML = "";

      let orderedArray = [...array].sort(
        (a, b) => Number(b.price) - Number(a.price),
      );

      orderedArray.forEach((annuncio) => {
        let div = document.createElement("div");

        div.classList.add(
          "col-8",
          "col-md-3",
          "d-flex",
          "justify-content-center",
          "my-3",
        );


        div.innerHTML = `
          <div class="card cardCustom">
            <img 
              src="${annuncio.image}" 
              class="card-img-top img-fluid rounded" 
              alt="${annuncio.name}"
            >

            <div class="card-body">
              <h5 class="card-title">${annuncio.name}</h5>
              <p class="card-text">${annuncio.price} <span class="fw-bold">€</span></p>
              <p class="card-text">${annuncio.category}</p>
            </div>
          </div>
        `;

        cardsWrapper.appendChild(div);
      });
    }

    // SETTO IL PREZZO MASSIMO DEL RANGE
    function setInputPrice() {
      let prices = data.map((annuncio) => Number(annuncio.price));

      let maxPrice = Math.max(...prices);
      let maxPriceCeil = Math.ceil(maxPrice);

      priceInput.max = maxPriceCeil;
      priceInput.value = maxPriceCeil;

      incrementNumber.innerHTML = maxPriceCeil;
    }

    // FILTRO PER CATEGORIA
    function filterByCategory(array) {
      let checkedCategory = document.querySelector(
        'input[name="categoryFilter"]:checked',
      ).value;

      if (checkedCategory == "all") {
        return array;
      }

      let filtered = array.filter(
        (annuncio) => annuncio.category == checkedCategory,
      );

      return filtered;
    }

    // FILTRO PER PREZZO
    function filterByPrice(array) {
      let priceValue = Number(priceInput.value);

      let filtered = array.filter(
        (annuncio) => Number(annuncio.price) <= priceValue,
      );

      return filtered;
    }

    // FILTRO PER PAROLA
    function filterByWord(array) {
      let word = wordInput.value.toLowerCase();

      let filtered = array.filter((annuncio) => {
        return annuncio.name.toLowerCase().includes(word);
      });

      return filtered;
    }

    // FILTRO GLOBALE
    function globalFilter() {
      let filteredByCategory = filterByCategory(data);
      let filteredByPrice = filterByPrice(filteredByCategory);
      let filteredByWord = filterByWord(filteredByPrice);

      showCards(filteredByWord);
    }

    // AVVIO INIZIALE
    setCategoryFilter();
    setInputPrice();
    showCards(data);

    // EVENTI SUI RADIO BUTTON
    let checkInputs = document.querySelectorAll(".form-check-input");

    checkInputs.forEach((checkInput) => {
      checkInput.addEventListener("click", () => {
        globalFilter();
      });
    });

    // EVENTO SUL RANGE PREZZO
    priceInput.addEventListener("input", () => {
      incrementNumber.innerHTML = priceInput.value;
      globalFilter();
    });

    // EVENTO SULL'INPUT TEXT
    wordInput.addEventListener("input", () => {
      globalFilter();
    });
  });
