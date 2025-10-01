// --------------------- Custom O2 Carousel ---------------------
const customCards = document.querySelectorAll('.card-block');
const customDots = document.querySelectorAll('.carousel-dots button');
let currentIndex = 0;

function showCustomCard(i){
  customCards.forEach(c => c.classList.remove('active'));
  customDots.forEach(d => d.classList.remove('active'));
  customCards[i].classList.add('active');
  customDots[i].classList.add('active');
}

// Dot navigation only
customDots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    currentIndex = i;
    showCustomCard(currentIndex);
  });
});

// --------------------- Shopping Cart ---------------------
let cartItemsArray = [];

function openPlantPopup(button){
  const card = button.closest('.plant-card');
  document.getElementById('popupName').innerText = card.dataset.name;
  document.getElementById('popupDesc').innerText = card.dataset.desc;
  document.getElementById('popupPrice').innerText = `₹ ${card.dataset.price}/-`;
  document.getElementById('popupImage').src = card.dataset.img;
  document.getElementById('popupQty').value = 1;
  document.getElementById('plantPopup').style.display = 'flex';
}

function closePlantPopup(){
  document.getElementById('plantPopup').style.display = 'none';
}

function addToCart(){
  const name = document.getElementById('popupName').innerText;
  const desc = document.getElementById('popupDesc').innerText;
  const price = document.getElementById('popupPrice').innerText;
  const img = document.getElementById('popupImage').src;
  const qty = parseInt(document.getElementById('popupQty').value);

  const existingIndex = cartItemsArray.findIndex(item => item.name===name);
  if(existingIndex >= 0){
    cartItemsArray[existingIndex].qty += qty;
  } else {
    cartItemsArray.push({name, desc, price, img, qty});
  }

  renderCart();
  closePlantPopup();
}

function renderCart() {
  const cartDropdown = document.getElementById('cartDropdown');
  cartDropdown.innerHTML = "";

  if (cartItemsArray.length === 0) {
    cartDropdown.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
    return;
  }

  let totalPrice = 0;

  cartItemsArray.forEach((item, index) => {
    const div = document.createElement('div');
    div.classList.add('cart-item');

    div.innerHTML = `
      <div class="cart-item-content">
        <img src="${item.img}" alt="${item.name}">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <label>Qty: 
            <input type="number" value="${item.qty}" min="1" onchange="updateQty(${index}, this.value)">
          </label>
          <p><strong>${item.price}</strong></p>
        </div>
        <button class="delete-btn" onclick="closeCartDropdown(${index})">&times;</button>
      </div>
    `;

    cartDropdown.appendChild(div);

    let itemPriceNumber = parseFloat(item.price.replace(/[^0-9.]/g, ''));
    totalPrice += itemPriceNumber * item.qty;
  });

  const totalDiv = document.createElement('div');
  totalDiv.style.textAlign = "right";
  totalDiv.style.fontWeight = "600";
  totalDiv.style.fontSize = "20px";
  totalDiv.style.marginTop = "8px";
  totalDiv.style.marginBottom = "8px";
  totalDiv.innerText = `Total: ₹ ${totalPrice}/-`;
  cartDropdown.appendChild(totalDiv);

  const checkoutBtn = document.createElement('button');
  checkoutBtn.classList.add('custom-icon-btn', 'w-100');
  checkoutBtn.innerText = 'Checkout';

  checkoutBtn.onclick = () => {
    if (confirm("Are you sure you want to proceed to checkout?")) {
      cartDropdown.style.display = "none";
    }
  };

  cartDropdown.appendChild(checkoutBtn);
}

function closeCart() {
  document.getElementById('cartDropdown').style.display = "none";
}

// Remove item & close dropdown
function closeCartDropdown(index) {
  removeCartItem(index);
  document.getElementById('cartDropdown').style.display = "none";
}

function toggleCart(){
  const cartDropdown = document.getElementById('cartDropdown');
  cartDropdown.style.display = cartDropdown.style.display === 'flex' ? 'none' : 'flex';
}

function updateQty(index, newQty){
  cartItemsArray[index].qty = parseInt(newQty);
  renderCart();
}

function removeCartItem(index){
  cartItemsArray.splice(index,1);
  renderCart();
}

  