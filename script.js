const nameInput = document.getElementById("productName");
const priceInput = document.getElementById("productPrice");
const categoryInput = document.getElementById("productCategory");
const addBtn = document.getElementById("addBtn");
const productList = document.getElementById("productList");
let products = JSON.parse(localStorage.getItem("products")) || [];
let editIndex = null;

function displayProducts() {
  productList.innerHTML = "";
  products.forEach((product, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${product.name}</td>
      <td>${product.category}</td>
      <td>Rs. ${product.price}</td>
      <td>
        <button class="action-btn view" onclick="viewProduct(${index})">View</button>
        <button class="action-btn edit" onclick="editProduct(${index})">Edit</button>
        <button class="action-btn delete" onclick="deleteProduct(${index})">Delete</button>
      </td>
    `;
    productList.appendChild(row);
  });
}

addBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const price = priceInput.value.trim();
  const category = categoryInput.value.trim();

  if (!name || !price || !category) {
    alert("Please fill all fields!");
    return;
  }

  if (editIndex === null) {
    products.push({ name, price, category });
  } else {
    products[editIndex] = { name, price, category };
    editIndex = null;
    addBtn.textContent = "Add Product";
  }

  localStorage.setItem("products", JSON.stringify(products));
  displayProducts();
  nameInput.value = "";
  priceInput.value = "";
  categoryInput.value = "";
});

function deleteProduct(index) {
  if (confirm("Are you sure you want to delete this product?")) {
    products.splice(index, 1);
    localStorage.setItem("products", JSON.stringify(products));
    displayProducts();
  }
}

function editProduct(index) {
  const product = products[index];
  nameInput.value = product.name;
  priceInput.value = product.price;
  categoryInput.value = product.category;
  editIndex = index;
  addBtn.textContent = "Update Product";
}

function viewProduct(index) {
  const modal = document.getElementById("viewModal");
  const product = products[index];

  document.getElementById("viewName").textContent = product.name;
  document.getElementById("viewCategory").textContent = product.category;
  document.getElementById("viewPrice").textContent = product.price;

  modal.style.display = "block";
}

document.querySelector(".close").onclick = () => {
  document.getElementById("viewModal").style.display = "none";
};

window.onclick = function (event) {
  const modal = document.getElementById("viewModal");
  if (event.target == modal) {
    modal.style.display = "none";
  }
};

displayProducts();