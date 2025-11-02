 const products = [
      { name: "Wireless Headphones", 
      price: "$59.99",
       image: "./images/headp.jpg",
        description: "High-quality sound with noise cancellation." },

      { name: "Smart Watch", 
      price: "$89.99", 
      image: "./images/sw.jpg", 
      description: "Track your health and stay connected." },
      { name: "Sneakers", 
      price: "$40.00.", 
      image: "./images/sneakers.avif",
       description: "Stylish and comfortable everyday wear." },

      { name: " Speaker",
       price: "$60.00", 
       image: "./images/speakers.avif",
        description: "Compact design with powerful sound." },
      {
    name: "Backpack",
    price: "$34.99",
    image: "./images/backpack.avif",
    description: "Durable, waterproof, and perfect for travel."
  },
  {
    name: "Gaming Mouse",
    price: "$29.99",
    image: "./images/mouse.avif",
    description: "RGB backlight and ultra-fast precision."
  },
  {
    name: "Laptop Stand",
    price: "$35.00",
    image: "./images/lapsatnd.jpeg",
    description: "Ergonomic design for comfortable viewing angles."
  },
  {
    name: "Wireless Keyboard",
    price: "$44.99",
    image: "./images/keyboard.avif",
    description: "Slim and silent typing experience."
  },
  {
    name: "Phone Tripod",
    price: "$19.99",
    image: "./images/tripod.jpg",
    description: "Adjustable tripod stand for phones and cameras."
  },
  {
    name: "PS4 Controller",
    price: "$22.99",
    image: "./images/PS4.jpg",
    description: "Wireless DualShock controller with precise response."
  },
  {
    name: "Digital Camera",
    price: "$94.99",
    image: "./images/camera.jpg",
    description: "Compact 20MP camera for clear photos and videos."
  },
  {
    name: "Generator",
    price: "$39.99",
    image: "./images/generator.webp",
    description: "Portable power source with low fuel use."
  },
  {
    name: "Dog Chain",
    price: "$12.99",
    image: "./images/dog chain.jpeg",
    description: "Strong steel chain with soft grip handle."
  }
];
    

    const container = document.getElementById("productContainer");

    products.forEach((product) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <div class="card-content">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="bottom">
            <span class="price">${product.price}</span>
            <button>Add to Cart</button>
          </div>
        </div>`;
      container.appendChild(card);
    });
  