'use strict';

// Hamburger toggle
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('primary-nav');
if (hamburger && nav) {
  hamburger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(open));
  });
}

// Gallery
const mainImage = document.getElementById('mainImage');
const thumbsWrap = document.getElementById('thumbs');
const dotsWrap = document.getElementById('dots');
const images = [
  './assets/img/a206a3992f8dd3b83e58b96d68af3ba37d448aff.png',
  './assets/img/b2f71c4475324f34aad0a5dfd4ccc2ae5d683571.png',
  './assets/img/b2f71c4475324f34aad0a5dfd4ccc2ae5d683571 (1).png',
  './assets/img/b2f71c4475324f34aad0a5dfd4ccc2ae5d683571 (2).png',
  './assets/img/12fac48c6538ab6d7d8141a165d9e6b51676f545.png'
];
let index = 0;

function setActive(i){
  index = (i + images.length) % images.length;
  mainImage.src = images[index];
  [...thumbsWrap.querySelectorAll('img')].forEach((img,idx)=>img.classList.toggle('active', idx===index));
  [...dotsWrap.querySelectorAll('button')].forEach((b,idx)=>b.classList.toggle('active', idx===index));
}

function buildGallery(){
  const fragT = document.createDocumentFragment();
  const fragD = document.createDocumentFragment();
  images.forEach((src,i)=>{
    const t = document.createElement('img');
    t.src = src; t.loading = 'lazy'; t.alt = 'thumbnail '+(i+1);
    t.addEventListener('click',()=>setActive(i));
    fragT.appendChild(t);

    const d = document.createElement('button');
    d.type='button';
    d.addEventListener('click',()=>setActive(i));
    fragD.appendChild(d);
  });
  thumbsWrap.appendChild(fragT);
  dotsWrap.appendChild(fragD);
  setActive(0);
}

if (mainImage && thumbsWrap && dotsWrap) {
  buildGallery();
  const prev = document.querySelector('.g-arrow.prev');
  const next = document.querySelector('.g-arrow.next');
  prev?.addEventListener('click',()=>setActive(index-1));
  next?.addEventListener('click',()=>setActive(index+1));
}

// Radio-driven Add to Cart link and expanding panels
const form = document.getElementById('purchaseForm');
const addToCart = document.getElementById('addToCart');

function updatePanels(){
  const sub = form.querySelector('input[name="subsize"]:checked')?.value;
  document.querySelectorAll('.expand').forEach(p=>{
    const isTarget = p.getAttribute('data-panel')===sub;
    p.style.display = isTarget ? 'block' : 'none';
  });
}

function updateCartLink(){
  const frag = form.querySelector('input[name="fragrance"]:checked')?.value || 'original';
  const purchase = form.querySelector('input[name="purchase"]:checked')?.value || 'every30';
  const sub = form.querySelector('input[name="subsize"]:checked')?.value || 'single';
  const key = `${sub}-${frag}-${purchase}`;
  // 9 variations (3x3) per sub type; for simplicity we encode to a dummy link
  addToCart.href = `https://example.com/cart?option=${encodeURIComponent(key)}`;
}

// Handle subscription toggling
// Handle subscription toggling
function setupSubscriptionTabs() {
  const subscriptionOptions = document.querySelectorAll('.subscription-option');
  
  // Function to close all subscription options
  function closeAllOptions() {
    subscriptionOptions.forEach(option => {
      option.classList.remove('active');
    });
  }

  // Add click event to each subscription option
  subscriptionOptions.forEach(option => {
    const header = option.querySelector('.option-header');
    const radio = option.querySelector('input[type="radio"]');
    
    if (header && radio) {
      header.addEventListener('click', (e) => {
        // Don't toggle if clicking on the radio or label
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'LABEL') {
          return;
        }
        
        // If this option is already active, do nothing
        if (option.classList.contains('active')) {
          return;
        }
        
        // Close all options first
        closeAllOptions();
        
        // Open this option
        option.classList.add('active');
        radio.checked = true;
        
        // Update cart
        updateCartLink();
      });
      
      // Also handle radio button changes
      radio.addEventListener('change', function() {
        if (this.checked) {
          closeAllOptions();
          option.classList.add('active');
        }
      });
    }
  });
  
  // Initialize with first option active if none is active
  const activeOption = document.querySelector('.subscription-option.active');
  if (!activeOption && subscriptionOptions.length > 0) {
    subscriptionOptions[0].classList.add('active');
    const firstRadio = subscriptionOptions[0].querySelector('input[type="radio"]');
    if (firstRadio) firstRadio.checked = true;
  }
}

// Initialize the subscription tabs
document.addEventListener('DOMContentLoaded', function() {
  setupSubscriptionTabs();
  
  // Initialize other functionality
  if (form && addToCart) {
    form.addEventListener('change', () => {
      updatePanels();
      updateCartLink();
    });
    updatePanels();
    updateCartLink();
  }
});

// Initialize the subscription toggling
document.addEventListener('DOMContentLoaded', function() {
  setupSubscriptionToggling();
  
  if (form && addToCart) {
    form.addEventListener('change', () => {
      updatePanels();
      updateCartLink();
    });
    updatePanels();
    updateCartLink();
  }
  
  // Initialize with the first option active if none is active
  const activeOption = document.querySelector('.subscription-option.active');
  if (!activeOption) {
    const firstOption = document.querySelector('.subscription-option');
    if (firstOption) {
      firstOption.classList.add('active');
      const firstRadio = firstOption.querySelector('input[type="radio"]');
      if (firstRadio) firstRadio.checked = true;
    }
  }
});

// Collection Accordion
const accordionHeaders = document.querySelectorAll('.accordion-header');
if (accordionHeaders.length > 0) {
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');
      
      // Close all items
      document.querySelectorAll('.accordion-item').forEach(i => {
        i.classList.remove('active');
        const icon = i.querySelector('i');
        if (icon) {
          icon.className = 'fas fa-plus';
        }
      });
      
      // Open clicked item if it was closed
      if (!isActive) {
        item.classList.add('active');
        const icon = header.querySelector('i');
        if (icon) {
          icon.className = 'fas fa-minus';
        }
      }
    });
  });
}

// Counters on scroll
const counters = document.querySelectorAll('.counter span[data-count]');
if (counters.length){
  const io = new IntersectionObserver((entries,obs)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        const el = e.target;
        const target = Number(el.getAttribute('data-count'))||0;
        const duration = 1200;
        const start = performance.now();
        const from = 0;
        function tick(now){
          const p = Math.min(1,(now-start)/duration);
          const val = Math.round(from + (target-from)*p);
          el.textContent = String(val);
          if(p<1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        obs.unobserve(el);
      }
    })
  },{threshold:0.3});
  counters.forEach(c=>io.observe(c));
}
