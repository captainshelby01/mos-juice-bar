const businessInfo = {
  name: "MO's Juice Bar",
  founder: "Morayo Ajayi",
  phone: "+2347018629601",
  email: "mosjuiceandwellnessbar@gmail.com",
  instagram: "https://www.instagram.com/mojuice_bar?igsh=ZnF2cnAyOHk3M3dq&utm_source=qr",
  facebook: "https://www.facebook.com/share/1EWm7jnSxo/",
  location: "Lagos Mainland, Lagos",
  whatsappMessage: "Hello! 👋 I’m interested in your fresh juices and would like to place an order. Please tell me more about your available blends and prices. 😊",
};

const products = [
  {
    id: "pineapple-ginger",
    name: "Pineapple & Ginger",
    category: "immunity",
    tagline: "Immunity & Digestion",
    description: "A refreshing blend rich in vitamin C and antioxidants, designed to support immunity, aid digestion, and keep you feeling energized.",
    ingredients: ["Pineapple", "Ginger"],
    price: 2500,
    image: "images/IMG_4835%20-%20morayo%20babayemi.jpeg",
    benefits: ["Supports immunity", "Aids digestion", "Energizing"],
    size: "500ml"
  },
  {
    id: "pineapple-beetroot-ginger",
    name: "Pineapple, Beetroot & Ginger",
    category: "energy",
    tagline: "Blood Circulation Booster",
    description: "A nourishing blend packed with antioxidants that supports blood circulation, boosts energy, and promotes overall wellness.",
    ingredients: ["Pineapple", "Beetroot", "Ginger"],
    price: 2500,
    image: "images/IMG_4142%20-%20morayo%20babayemi.jpeg",
    benefits: ["Supports blood circulation", "Boosts energy", "Promotes wellness"],
    size: "500ml"
  },
  {
    id: "pineapple-carrot-turmeric",
    name: "Pineapple, Carrot, Turmeric & Ginger",
    category: "immunity",
    tagline: "Healthy Skin & Vitality",
    description: "A vibrant blend rich in vitamins and anti-inflammatory properties, crafted to support immunity, healthy skin, and overall vitality.",
    ingredients: ["Pineapple", "Carrot", "Turmeric", "Ginger"],
    price: 2500,
    image: "images/IMG_4401%20-%20morayo%20babayemi.jpeg",
    benefits: ["Rich in vitamins", "Anti-inflammatory", "Healthy skin"],
    size: "500ml"
  },
  {
    id: "pineapple-cucumber-ginger",
    name: "Pineapple, Cucumber & Ginger",
    category: "hydration",
    tagline: "Light & Hydrating",
    description: "A light and hydrating blend that helps refresh the body, support digestion, and promote healthy hydration.",
    ingredients: ["Pineapple", "Cucumber", "Ginger"],
    price: 2500,
    image: "images/IMG_4370%20-%20morayo%20babayemi.jpeg",
    benefits: ["Refreshes the body", "Supports digestion", "Healthy hydration"],
    size: "500ml"
  },
  {
    id: "tigernut-coconut-dates",
    name: "Tigernut, Coconut, Dates & Ginger",
    category: "energy",
    tagline: "Creamy & Naturally Sweet",
    description: "A creamy and naturally sweet drink rich in fiber and essential nutrients, providing lasting energy and supporting digestive health.",
    ingredients: ["Tigernut", "Coconut", "Dates", "Ginger"],
    price: 2500,
    image: "images/IMG_4142%20-%20morayo%20babayemi.jpeg",
    benefits: ["Rich in fiber", "Lasting energy", "Supports digestive health"],
    size: "500ml"
  },
  {
    id: "green-detox",
    name: "Green Detox Blend",
    category: "detox",
    tagline: "Our Signature Green Blend",
    description: "Our signature green blend, packed with nutrients and antioxidants to support detoxification, hydration, digestion, and overall wellness.",
    ingredients: ["Pineapple", "Celery", "Cucumber", "Lemon", "Spinach", "Green Apple", "Mint", "Ginger"],
    price: 3000,
    image: "images/IMG_4837%20-%20morayo%20babayemi.jpeg",
    benefits: ["Supports detoxification", "Hydrating", "Nutrient-packed"],
    size: "500ml"
  },
  {
    id: "cucumber-beetroot-ginger",
    name: "Cucumber, Beetroot & Ginger",
    category: "hydration",
    tagline: "Hydrating & Nutrient-Rich",
    description: "A hydrating and nutrient-rich blend that helps refresh the body, supports circulation, and contributes to overall wellness.",
    ingredients: ["Cucumber", "Beetroot", "Ginger"],
    price: 2500,
    image: "images/IMG_4835%20-%20morayo%20babayemi.jpeg",
    benefits: ["Refreshes the body", "Supports circulation", "Nutrient-rich"],
    size: "500ml"
  }
];

// Open General WhatsApp Message
function openGeneralWhatsApp() {
  const encodedMsg = encodeURIComponent(businessInfo.whatsappMessage);
  window.open(`https://wa.me/2347018629601?text=${encodedMsg}`, "_blank", "noopener,noreferrer");
}

// Open Specific Product Order WhatsApp Message
function openProductWhatsApp(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const formattedPrice = `₦${product.price.toLocaleString()}`;
  const customMessage = `Hello! 👋 I'm on your website and I would like to order "${product.name}" (${formattedPrice} for ${product.size}). Please confirm my order and explain how delivery to my address works. 😊`;
  const encodedText = encodeURIComponent(customMessage);
  window.open(`https://wa.me/2347018629601?text=${encodedText}`, "_blank", "noopener,noreferrer");
}

// Render Products function
function renderProducts(filterCategory = 'all') {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  
  grid.innerHTML = '';
  
  const filtered = filterCategory === 'all' 
    ? products 
    : products.filter(p => p.category === filterCategory);
    
  filtered.forEach(product => {
    const card = document.createElement('div');
    card.className = "flex flex-col bg-[#FCFBF8] rounded-3xl overflow-hidden border border-slate-100 hover:shadow-xl hover:border-brand-orange-200/50 transition-all duration-300 group relative";
    
    // Badge HTML
    const badgeHTML = product.badge 
      ? `<div class="absolute top-4 left-4 bg-brand-orange-500/95 backdrop-blur-sm text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-xl shadow-sm">${product.badge}</div>`
      : '';
      
    // Ingredients HTML
    const ingredientsHTML = product.ingredients.map(ing => 
      `<span class="bg-brand-green-50 text-brand-green-700 text-[11px] font-semibold px-2.5 py-1 rounded-md">${ing}</span>`
    ).join('');
    
    // Benefits HTML
    const benefitsHTML = product.benefits.map(benefit => 
      `<li class="flex items-start gap-2 text-xs text-slate-500">
         <svg class="w-3.5 h-3.5 text-brand-green-500 mt-0.5 shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
         <span>${benefit}</span>
       </li>`
    ).join('');
    
    card.innerHTML = `
      <div class="relative overflow-hidden aspect-[4/3] bg-slate-100">
        <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerpolicy="no-referrer" />
        ${badgeHTML}
        <div class="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm text-slate-800 text-xs font-bold px-2.5 py-1 rounded-lg shadow-sm">
          ${product.size} Bottle
        </div>
      </div>
      <div class="flex flex-col flex-1 p-6 sm:p-7">
        <div class="flex justify-between items-start mb-2">
          <h3 class="font-display text-xl font-extrabold text-slate-900 group-hover:text-brand-orange-600 transition-colors">
            ${product.name}
          </h3>
          <div class="text-right">
            <span class="font-display font-extrabold text-brand-orange-600 text-xl block">
              ₦${product.price.toLocaleString()}
            </span>
          </div>
        </div>
        <p class="text-slate-400 font-sans text-xs font-semibold mb-4 tracking-wide uppercase">
          ${product.tagline}
        </p>
        <p class="text-slate-600 font-sans text-sm mb-5 leading-relaxed flex-1">
          ${product.description}
        </p>
        <div class="mb-5">
          <p class="text-xs font-bold text-slate-800 mb-2.5 flex items-center gap-1">
            <span>What's inside:</span>
          </p>
          <div class="flex flex-wrap gap-1.5">
            ${ingredientsHTML}
          </div>
        </div>
        <div class="border-t border-slate-100/80 pt-4 mb-6">
          <p class="text-xs font-bold text-slate-800 mb-2">Key Health Benefits:</p>
          <ul class="space-y-1.5">
            ${benefitsHTML}
          </ul>
        </div>
        <button onclick="openProductWhatsApp('${product.id}')" class="w-full flex items-center justify-center gap-2 bg-brand-green-500 text-white hover:bg-brand-green-600 font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-brand-green-500/10 hover:shadow-brand-green-500/20 active:scale-98 transition-all cursor-pointer">
          <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          <span>Order on WhatsApp</span>
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Initialization and Event Listeners
document.addEventListener('DOMContentLoaded', () => {

  // Global WhatsApp click handlers
  document.querySelectorAll('.whatsapp-trigger').forEach(btn => {
    btn.addEventListener('click', openGeneralWhatsApp);
  });

  // Mobile Menu Toggle
  const menuToggle = document.getElementById('nav-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      if (isHidden) {
        mobileMenu.classList.remove('hidden');
        menuIconOpen.classList.add('hidden');
        menuIconClose.classList.remove('hidden');
      } else {
        mobileMenu.classList.add('hidden');
        menuIconOpen.classList.remove('hidden');
        menuIconClose.classList.add('hidden');
      }
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuIconOpen.classList.remove('hidden');
        menuIconClose.classList.add('hidden');
      });
    });
  }

  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('bg-white/95', 'backdrop-blur-md', 'shadow-sm', 'border-b', 'border-brand-orange-100/50', 'py-3');
      navbar.classList.remove('bg-transparent', 'py-5');
    } else {
      navbar.classList.remove('bg-white/95', 'backdrop-blur-md', 'shadow-sm', 'border-b', 'border-brand-orange-100/50', 'py-3');
      navbar.classList.add('bg-transparent', 'py-5');
    }
  });

  // Products filtering
  renderProducts('all');
  
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Update styling
      filterBtns.forEach(b => {
        b.classList.remove('bg-brand-orange-500', 'text-white', 'shadow-md', 'shadow-brand-orange-500/15', 'scale-102');
        b.classList.add('bg-slate-50', 'text-slate-600', 'hover:bg-slate-100', 'border-slate-100');
      });
      const target = e.currentTarget;
      target.classList.remove('bg-slate-50', 'text-slate-600', 'hover:bg-slate-100', 'border-slate-100');
      target.classList.add('bg-brand-orange-500', 'text-white', 'shadow-md', 'shadow-brand-orange-500/15', 'scale-102');
      
      const filterValue = target.getAttribute('data-filter');
      renderProducts(filterValue);
    });
  });

  // FAQ Accordion
  const faqButtons = document.querySelectorAll('.faq-toggle');
  faqButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const content = btn.nextElementSibling;
      const iconOpen = btn.querySelector('.faq-icon-open');
      const iconClosed = btn.querySelector('.faq-icon-closed');
      
      const isOpen = !content.classList.contains('hidden');
      
      // Close all other FAQs (optional, but good UX)
      document.querySelectorAll('.faq-content').forEach(c => c.classList.add('hidden'));
      document.querySelectorAll('.faq-icon-open').forEach(i => i.classList.add('hidden'));
      document.querySelectorAll('.faq-icon-closed').forEach(i => i.classList.remove('hidden'));

      if (!isOpen) {
        content.classList.remove('hidden');
        iconClosed.classList.add('hidden');
        iconOpen.classList.remove('hidden');
      }
    });
  });

  // Populate Contact Form Product Select Options dynamically
  const productSelect = document.getElementById('selectedProduct');
  if (productSelect) {
    products.forEach(p => {
      const option = document.createElement('option');
      option.value = p.id;
      option.textContent = `${p.name} — ₦${p.price.toLocaleString()} (${p.size})`;
      productSelect.appendChild(option);
    });
  }

  // Contact Form Submission
  const contactForm = document.getElementById('contact-form');
  const successMessage = document.getElementById('form-success-msg');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const selectedProductId = document.getElementById('selectedProduct').value;
      const quantity = document.getElementById('quantity').value;
      const message = document.getElementById('message').value;

      let customText = `Hello! 👋 My name is ${name}.\n`;
      if (selectedProductId !== "general") {
        const prod = products.find(p => p.id === selectedProductId);
        customText += `I would like to order ${quantity} bottle(s) of "${prod ? prod.name : ''}".\n`;
      } else {
        customText += `I'm interested in enquiring about your juices.\n`;
      }
      if (message.trim()) {
        customText += `Message: ${message}\n`;
      }
      if (email.trim()) {
        customText += `My email: ${email}\n`;
      }
      customText += `Please let me know how to proceed. 😊`;

      const encodedText = encodeURIComponent(customText);
      window.open(`https://wa.me/2347018629601?text=${encodedText}`, "_blank", "noopener,noreferrer");
      
      if (successMessage) {
        successMessage.classList.remove('hidden');
      }
    });
  }
});
