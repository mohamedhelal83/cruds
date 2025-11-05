// Greeting >>>>>>>>>>>>>>>>>>>>>>>>>>>
function updateGreeting() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const seconds = now.getSeconds().toString().padStart(2, '0');

  let greeting;
  if (hours < 10) {
    greeting = "Good morning, mohammed helal";
  } else if (hours < 20) {
    greeting = "Good day, mohammed helal";
  } else {
    greeting = "Good evening, mohammed helal";
  }

  document.getElementById("say").innerHTML = `${greeting} <br/> Current time: ${hours}:${minutes}:${seconds}`;
}
updateGreeting();
setInterval(updateGreeting, 1000);


// start translate >>>>>>>>>>>>>>>>>>>>>>>>>>>>
function setLanguage(lang) {
   localStorage.setItem("siteLang", lang);
  // Labels
  document.querySelector('label[for="productName"]').innerText = translations[lang].productNameLabel;
  document.querySelector('label[for="productPrice"]').innerText = translations[lang].productPriceLabel;
  document.querySelector('label[for="productCategory"]').innerText = translations[lang].productCategoryLabel;
  document.querySelector('label[for="productDescription"]').innerText = translations[lang].productDescriptionLabel;
  document.querySelector('label[for="productImage"]').innerText = translations[lang].productImageLabel;

  // Placeholders
  productNameInput.placeholder = translations[lang].productNameLabel;
  productPriceInput.placeholder = translations[lang].productPriceLabel;
  productCategoryInput.placeholder = translations[lang].productCategoryLabel;
  productDescriptionInput.placeholder = translations[lang].productDescriptionLabel;
  searchInput.placeholder = translations[lang].searchInput;

  // Buttons
  addBtn.innerText = translations[lang].addBtn;
  updateBtn.innerText = translations[lang].updateBtn;

  // Alert messages
  document.querySelectorAll('.alert-danger p').forEach((p, index) => {
    const keys = ["productName", "productPrice", "productCategory", "productDescription", "productImage"];
    p.innerText = translations[lang].alerts[keys[index]];
  });

}
window.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem("siteLang") || "en"; 
  setLanguage(savedLang);
});
document.getElementById('lang-en').addEventListener('click', () => setLanguage('en'));
document.getElementById('lang-ar').addEventListener('click', () => setLanguage('ar'));

// end  translate >>>>>>>>>>>>>>>>>>>>>>>>>>>>


let productNameInput = document.getElementById("productName");
let productPriceInput = document.getElementById("productPrice");
let productCategoryInput = document.getElementById("productCategory");
let productDescriptionInput = document.getElementById("productDescription");
let productImageInput = document.getElementById("productImage");
let rowData = document.getElementById("rowData");
let searchInput = document.getElementById("searchInput");
let addBtn = document.getElementById("addBtn");
let updateBtn = document.getElementById("updateBtn");
let totalProducts;
let updateIndex;

if (localStorage.getItem("products") !== null) {
  totalProducts = JSON.parse(localStorage.getItem("products"));
  displayProduct();
} else {
  totalProducts = [];
}

//  celebration >>>>>>>>>>>>>>>>>>>>>>>
function confettiRain() {
  const duration = 2000; 
  const animationEnd = Date.now() + duration;
  const defaults = { 
    startVelocity: 20,   
    spread: 300,          
    ticks: 100,        
    zIndex: 999,
    gravity: 1       
  };

  const interval = setInterval(function() {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    confetti(Object.assign({}, defaults, {
      particleCount: 50,
      origin: { x: Math.random(), y: 0 } 
    }));
  }, 100); 
}

// start add (create )>>>>>>>>>>>>>>>>>>>>>>>>>>
function addProduct() {
  if(
    validateForm(productNameInput)&&
    validateForm(productPriceInput)&&
    validateForm(productCategoryInput)&&
    validateForm(productDescriptionInput)&&
    validateForm(productImageInput) 
  ){
     let product = {
    name: productNameInput.value,
    price: productPriceInput.value,
    category: productCategoryInput.value,
    description: productDescriptionInput.value,
    image:  productImageInput.files[0]?
     `images/${productImageInput.files[0].name}`
    : "images/placeholder.png",
  };
  Swal.fire({
    position: "center-center",
    icon: "success",
    title: "Your product has been added",
    showConfirmButton: false,
    timer: 1000,
  });
  Swal.fire({
  position: "center-center",
  icon: "success",
  title: "Your product has been added",
  showConfirmButton: false,
  timer: 2000,
});

confettiRain();  
  totalProducts.push(product);
  localStorage.setItem("products", JSON.stringify(totalProducts));

  clearForm();
  displayProduct();
  }


}
// end create >>>>>>>>>>>>>>>
// start clear >>>>>>>>>>>>>>>>>>>>>
function clearForm() {
  productNameInput.value = null;
  productPriceInput.value = null;
  productCategoryInput.value = null;
  productDescriptionInput.value = null;
  productImageInput.value = null;

  productNameInput.classList.remove('is-valid');
  productPriceInput.classList.remove('is-valid');
  productCategoryInput.classList.remove('is-valid');
  productDescriptionInput.classList.remove('is-valid');
  productImageInput.classList.remove('is-valid');
}
// end clear >>>>>>>>>>>>>>>>>>>>>>>>
// start show >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function displayProduct() {
  let cartoona = "";
  for (let i = 0; i < totalProducts.length; i++) {
    cartoona += `
     <div class=" col-sm-6 col-md-3 my-3">
      <div class="item">
        <img src="${totalProducts[i].image}"alt="mobile"/>
        <h2>Name : ${totalProducts[i].name}</h2>
        <h3>price : ${totalProducts[i].price}</h3>
        <h3>Category:${totalProducts[i].category}</h3>
        <p>Description :${totalProducts[i].description}</p>
        <button onclick="deleteProduct(${i})" class=" btn btn-danger w-100">Delete</button>
         <button onclick="setFormForUpdate(${i})" class=" btn btn-warning mt-2 w-100">
        <a class="text-decoration-none text-white" href="#main-inputs">Update</a>
        </button>
      </div>
    </div>
    `;
  }
  rowData.innerHTML = cartoona;
}
// end show >>>>>>>>>>>>>>>>>>>>>>>>

// start delete  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function deleteProduct(deleteIndex) {
  Swal.fire({
    title: "Are you sure?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      totalProducts.splice(deleteIndex, 1);
      localStorage.setItem("products", JSON.stringify(totalProducts));
      displayProduct();
    }
  });
}
// end delete  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// start search >>>>>>>>>>>>>>>>>>>>
function searchProduct() {
  let searchItem = searchInput.value;
  let cartoona = "";
  for (let i = 0; i < totalProducts.length; i++) {
    if (
      totalProducts[i].name.toLowerCase().includes(searchItem.toLowerCase())
    ) {
      cartoona += `
     <div class="col-md-3 my-3">
      <div class="item">
        <img src="${totalProducts[i].image}"alt="mobile"/>
        <h2>Name : ${totalProducts[i].name.replaceAll(
          searchInput.value,
          `<span class="bg-info">${searchInput.value}</span>`
        )}</h2>
        <h3>price : ${totalProducts[i].price}</h3>
        <h3>Category:${totalProducts[i].category}</h3>
        <p>Description :${totalProducts[i].description}</p>
        <button onclick="deleteProduct(${i})" class=" btn btn-danger w-100">Delete</button>
        <button onclick="setFormForUpdate(${i})" class=" btn btn-warning mt-2 w-100">
        <a class="text-decoration-none text-white" href="#main-inputs">Update</a>
        </button>
      </div>
    </div>
   `;
    }
  }
  rowData.innerHTML = cartoona;
}
// end search  >>>>>>>>>>>>>>>>>>>>

// start set  update >>>>>>>>>>>
function setFormForUpdate(i) {
  updateIndex = i;
  productNameInput.value = totalProducts[i].name;
  productPriceInput.value = totalProducts[i].price;
  productCategoryInput.value = totalProducts[i].category;
  productDescriptionInput.value = totalProducts[i].description;
  addBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
  updateBtn.classList.add("d-block");
}
// end set update >>>>>>>>>>>>>>>>>>
// start real update >>>>>>>>>>>>>>>>>
function updateProduct() {

   if(
    validateForm(productNameInput)&&
    validateForm(productPriceInput)&&
    validateForm(productCategoryInput)&&
    validateForm(productDescriptionInput)
  ){
  totalProducts[updateIndex].name = productNameInput.value;
  totalProducts[updateIndex].price = productPriceInput.value;
  totalProducts[updateIndex].category = productCategoryInput.value;
  totalProducts[updateIndex].description = productDescriptionInput.value;
    if (productImageInput.files.length > 0) {
      totalProducts[updateIndex].image = `images/${productImageInput.files[0].name}`;
    }
  Swal.fire({
    title: "Updated Successfully!",
    icon: "success",
    draggable: true,
  });
  displayProduct();
  localStorage.setItem("products", JSON.stringify(totalProducts));
  addBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");
  clearForm();
  }
}
// end  real update >>>>>>>>>>>

// start  validation >>>>>>>>>>>>>>>>
function validateForm(element) {
  var regex = {
    productName:/^[A-Z]{1}[a-z\s]{3,10}(?:\d{1,3})?$/i,
    productPrice: /^([1-9][0-9]{2,4}|100000)$/,
    productCategory: /^(Tv|Mobile|Screen|Labtop)$/i,
    productDescription: /^.{3,20}$/,
    productImage:/^.{1,}\.(jpg|png|jpeg)$/i
  };
    if(element.id === "productImage" && element.files.length === 0){
    element.classList.remove("is-invalid");
    element.classList.remove("is-valid");
    element.nextElementSibling.classList.add("d-none");
    return true;
  }
  if (regex[element.id].test(element.value)) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    element.nextElementSibling.classList.add("d-none");
    return true ;
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    element.nextElementSibling.classList.remove("d-none");
    return false ;
  }

}
// end validation >>>>>>>>>>>>>>>>>>>>
