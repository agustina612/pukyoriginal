let cart = [];

let products = [
  { id:1, name:"Producto 1", price:50, image:"products/6f5505b51b0565aa69fdb4dc596e2102.jpg", description:"Descripción del Producto 1."},
  { id:2, name:"Producto 2", price:35, image:"products/44a391c2434ae81ce15d266f7758d73e.jpg", description:"Descripción del Producto 2."},
  { id:3, name:"Producto 3", price:40, image:"products/ae425a6d60195f1d7ad8e1d55c60ef53.jpg", description:"Descripción del Producto 3."},
  { id:4, name:"Producto 4", price:25, image:"products/d172341ebfe8f80c1c0b36538bdd9f39.jpg", description:"Descripción del Producto 4."},
  { id:5, name:"Producto 5", price:30, image:"products/ef5aa812376d119d4ea778a619b87194.jpg", description:"Descripción del Producto 5."},
  { id:6, name:"Producto Negocio", price:60, image:"products/para_negocio.jpg", description:"Descripción del Producto Negocio."},
];

const baseURL = "https://agustina612.github.io/alifrankMarket.github.io/"; // TU URL pública

displayProducts();

function displayProducts(){
  const container = document.getElementById("productContainer");
  container.innerHTML="";
  products.forEach(product=>{
    container.innerHTML+=`
      <div class="product">
        <img src="${product.image}" alt="${product.name}" onclick="showDescription(${product.id})">
        <h2>${product.name}</h2>
        <p>Precio: $${product.price}</p>
        <button onclick="addToCart(${product.id})">Agregar al carrito</button>
      </div>
    `;
  });
}

function addToCart(id){
  const product = products.find(p=>p.id===id);
  const cartItem = cart.find(c=>c.id===id);
  if(cartItem) cartItem.qty++;
  else cart.push({...product, qty:1});
  updateCart();
}

function updateCart(){
  document.getElementById("cartCount").innerText=cart.reduce((a,b)=>a+b.qty,0);
  const cartItems=document.getElementById("cartItems");
  cartItems.innerHTML="";
  cart.forEach(item=>{
    cartItems.innerHTML+=`
      <div class="cart-item">
        ${item.name} x ${item.qty} - $${item.price*item.qty}
        <button onclick="removeFromCart(${item.id})">Eliminar</button>
      </div>
    `;
  });
  document.getElementById("cartTotal").innerText=cart.reduce((a,b)=>a+b.price*b.qty,0);
}

function removeFromCart(id){ cart=cart.filter(item=>item.id!==id); updateCart(); }
function clearCart(){ cart=[]; updateCart(); }
function toggleCart(){
  const modal=document.getElementById("cartModal");
  modal.style.display = modal.style.display==="flex"?"none":"flex";
}

// Modal descripción
function showDescription(id){
  const product = products.find(p=>p.id===id);
  if(!product) return;
  document.getElementById("descTitle").innerText=product.name;
  document.getElementById("descText").innerText=product.description;
  const link = document.getElementById("descLink");
  link.href = baseURL + "index.html#producto" + product.id;
  document.getElementById("descriptionModal").style.display="flex";
}

document.getElementById("closeDescription").onclick = ()=>{
  document.getElementById("descriptionModal").style.display="none";
}

// Checkout con EmailJS
function checkout(){
  if(cart.length===0){ alert("Tu carrito está vacío."); return; }

  const productList = cart.map(item=>`${item.name} x${item.qty} - $${item.price*item.qty} - ${baseURL}index.html#producto${item.id}`).join("\n");
  const total = cart.reduce((a,b)=>a+b.price*b.qty,0);

  const message = `¡Gracias por tu compra en ALIFRA-Market!\n\nLos productos comprados son:\n\n${productList}\n\nTotal de la compra: $${total}\n\n¡Gracias por elegirnos!`;

  const templateParams = {
    to_email: "aldanaarias756@gmail.com",        // Correo principal
    cc_email: "caballerofranco74@gmail.com",     // Correo en copia
    from_name: "ALIFRA-Market",
    from_email: "no-reply@aliframarket.com",
    message: message,
    total: total,
  };

  emailjs.send("gmail", "template_uvlqjir", templateParams)
    .then(response=>{
      alert("¡Compra realizada y correo enviado!");
      clearCart();
      toggleCart();
    }, error=>{
      console.error("Error al enviar el correo:", error);
      alert("Compra realizada pero no se pudo enviar el correo.");
      clearCart();
      toggleCart();
    });
}
