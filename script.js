const cars = [
  {
    id: 1,
    brand: 'BMW',
    model: 'M4 Coupe',
    category: 'Sports',
    fuel: 'Petrol',
    transmission: 'Automatic',
    seats: 4,
    rating: 4.9,
    price: 120,
    available: true,
    image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 2,
    brand: 'Tesla',
    model: 'Model Y',
    category: 'Electric',
    fuel: 'Electric',
    transmission: 'Automatic',
    seats: 5,
    rating: 4.8,
    price: 95,
    available: true,
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 3,
    brand: 'Mercedes',
    model: 'E-Class',
    category: 'Luxury',
    fuel: 'Diesel',
    transmission: 'Automatic',
    seats: 5,
    rating: 4.7,
    price: 110,
    available: false,
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 4,
    brand: 'Honda',
    model: 'Civic',
    category: 'Sedan',
    fuel: 'Petrol',
    transmission: 'Manual',
    seats: 5,
    rating: 4.6,
    price: 65,
    available: true,
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 5,
    brand: 'Audi',
    model: 'Q5',
    category: 'SUV',
    fuel: 'Diesel',
    transmission: 'Automatic',
    seats: 5,
    rating: 4.8,
    price: 100,
    available: true,
    image: 'https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 6,
    brand: 'Nissan',
    model: 'Leaf',
    category: 'Electric',
    fuel: 'Electric',
    transmission: 'Automatic',
    seats: 4,
    rating: 4.5,
    price: 70,
    available: true,
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 7,
    brand: 'Toyota',
    model: 'Corolla',
    category: 'Sedan',
    fuel: 'Petrol',
    transmission: 'Automatic',
    seats: 5,
    rating: 4.6,
    price: 60,
    available: true,
    image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 8,
    brand: 'Range Rover',
    model: 'Evoque',
    category: 'SUV',
    fuel: 'Diesel',
    transmission: 'Automatic',
    seats: 5,
    rating: 4.8,
    price: 115,
    available: true,
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 9,
    brand: 'Porsche',
    model: 'Taycan',
    category: 'Luxury',
    fuel: 'Electric',
    transmission: 'Automatic',
    seats: 4,
    rating: 4.9,
    price: 160,
    available: false,
    image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 10,
    brand: 'Kia',
    model: 'Sportage',
    category: 'SUV',
    fuel: 'Petrol',
    transmission: 'Manual',
    seats: 5,
    rating: 4.5,
    price: 72,
    available: true,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 11,
    brand: 'BMW',
    model: 'M4 GT3',
    category: 'Sports',
    fuel: 'Petrol',
    transmission: 'Automatic',
    seats: 2,
    rating: 5.0,
    price: 210,
    available: true,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 12,
    brand: 'Toyota',
    model: 'Fortuner',
    category: 'SUV',
    fuel: 'Diesel',
    transmission: 'Automatic',
    seats: 7,
    rating: 4.7,
    price: 98,
    available: true,
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 13,
    brand: 'BMW',
    model: 'i8',
    category: 'Luxury',
    fuel: 'Hybrid',
    transmission: 'Automatic',
    seats: 4,
    rating: 4.9,
    price: 180,
    available: false,
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80'
  }
];

const favorites = new Set(JSON.parse(localStorage.getItem('favorites') || '[]'));

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove('show'), 2200);
}

function initLoading() {
  const loadingScreen = document.getElementById('loadingScreen');
  if (loadingScreen) {
    window.setTimeout(() => loadingScreen.classList.add('hidden'), 900);
  }
}

function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.body.classList.add('dark');
  }
  const toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
      toggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
      showToast('Theme updated');
    });
    toggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
  }
}

function initNav() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }
}

function initReveal() {
  const items = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((item) => observer.observe(item));
}

function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.style.display = window.scrollY > 400 ? 'block' : 'none';
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function renderCars() {
  const grid = document.getElementById('carGrid');
  if (!grid) return;
  const search = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const category = document.getElementById('categoryFilter')?.value || '';
  const fuel = document.getElementById('fuelFilter')?.value || '';
  const seats = document.getElementById('seatsFilter')?.value || '';
  const rating = Number(document.getElementById('ratingFilter')?.value || 0);

  const filtered = cars.filter((car) => {
    const matchesSearch = `${car.brand} ${car.model}`.toLowerCase().includes(search);
    const matchesCategory = !category || car.category === category;
    const matchesFuel = !fuel || car.fuel === fuel;
    const matchesSeats = !seats || car.seats === Number(seats);
    const matchesRating = !rating || car.rating >= rating;
    return matchesSearch && matchesCategory && matchesFuel && matchesSeats && matchesRating;
  });

  if (!filtered.length) {
    grid.innerHTML = '<div class="filter-card"><p>No cars match your filters.</p></div>';
    return;
  }

  grid.innerHTML = filtered.map((car) => `
    <article class="car-card reveal">
      <img src="${car.image}" alt="${car.brand} ${car.model}" />
      <div class="card-body">
        <div class="card-top">
          <div>
            <h3>${car.brand} ${car.model}</h3>
            <p>${car.category} • ${car.transmission}</p>
          </div>
          <button class="favorite-btn" data-id="${car.id}" aria-label="Favorite ${car.brand} ${car.model}">${favorites.has(car.id) ? '♥' : '♡'}</button>
        </div>
        <div class="price-pill">$${car.price}/day</div>
        <p>Fuel: ${car.fuel} • Seats: ${car.seats} • Rating: ${car.rating}</p>
        <p class="status">${car.available ? 'Available now' : 'Booked'}</p>
        <div class="card-actions">
          <a class="btn btn-primary" href="pages/booking.html?car=${car.id}">Book Now</a>
          <a class="btn btn-secondary" href="pages/booking.html?car=${car.id}">View Details</a>
        </div>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.favorite-btn').forEach((btn) => {
    btn.addEventListener('click', () => toggleFavorite(Number(btn.dataset.id)));
  });
}

function toggleFavorite(id) {
  if (favorites.has(id)) {
    favorites.delete(id);
    showToast('Removed from favorites');
  } else {
    favorites.add(id);
    showToast('Added to favorites');
  }
  localStorage.setItem('favorites', JSON.stringify([...favorites]));
  renderCars();
}

function initCarCatalog() {
  ['searchInput', 'categoryFilter', 'fuelFilter', 'seatsFilter', 'ratingFilter'].forEach((id) => {
    const element = document.getElementById(id);
    if (element) {
      element.addEventListener('input', renderCars);
      element.addEventListener('change', renderCars);
    }
  });
  renderCars();
}

function populateCarSelect() {
  const carSelect = document.getElementById('carSelect');
  if (!carSelect) return;
  carSelect.innerHTML = '<option value="">Select a car</option>' + cars.map((car) => `
    <option value="${car.id}">${car.brand} ${car.model}</option>
  `).join('');
}

function initBookingForm() {
  const form = document.getElementById('bookingForm');
  const pricePerDay = document.getElementById('pricePerDay');
  const rentalDays = document.getElementById('rentalDays');
  const insurance = document.getElementById('insurance');
  const tax = document.getElementById('tax');
  const discount = document.getElementById('discount');
  const total = document.getElementById('total');
  const pickup = document.getElementById('pickupDate');
  const returnDate = document.getElementById('returnDate');
  const carSelect = document.getElementById('carSelect');

  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const preselectedCarId = Number(params.get('car'));
  const selectedCar = cars.find((car) => car.id === preselectedCarId);
  if (selectedCar && carSelect) {
    carSelect.value = selectedCar.id;
  }

  const updateSummary = () => {
    const car = cars.find((entry) => entry.id === Number(carSelect?.value || 0));
    const price = car?.price || 0;
    const pickupValue = pickup?.value;
    const returnValue = returnDate?.value;
    if (!pickupValue || !returnValue) {
      rentalDays.textContent = '0';
      pricePerDay.textContent = '$0';
      insurance.textContent = '$0';
      tax.textContent = '$0';
      discount.textContent = '$0';
      total.textContent = '$0';
      return;
    }

    const start = new Date(pickupValue);
    const end = new Date(returnValue);
    const diff = Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1);
    const base = price * diff;
    const insuranceCharge = Math.round(base * 0.1);
    const taxAmount = Math.round(base * 0.08);
    const discountAmount = diff > 5 ? 35 : 0;
    const totalAmount = base + insuranceCharge + taxAmount - discountAmount;

    rentalDays.textContent = diff;
    pricePerDay.textContent = `$${base}`;
    insurance.textContent = `$${insuranceCharge}`;
    tax.textContent = `$${taxAmount}`;
    discount.textContent = `$${discountAmount}`;
    total.textContent = `$${totalAmount}`;
  };

  [pickup, returnDate, carSelect].filter(Boolean).forEach((input) => input.addEventListener('change', updateSummary));
  [pickup, returnDate].filter(Boolean).forEach((input) => input.addEventListener('input', updateSummary));
  updateSummary();

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const pickupValue = formData.get('pickupDate');
    const returnValue = formData.get('returnDate');

    if (!name || !email || !phone || !pickupValue || !returnValue) {
      showToast('Please fill in all required fields');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please enter a valid email');
      return;
    }

    if (new Date(returnValue) <= new Date(pickupValue)) {
      showToast('Return date must be after pickup date');
      return;
    }

    showToast('Booking confirmed successfully');
    form.reset();
    updateSummary();
  });
}

function initFaq() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        items.forEach((other) => {
          if (other !== item) other.open = false;
        });
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initLoading();
  initTheme();
  initNav();
  initReveal();
  initBackToTop();
  initCarCatalog();
  populateCarSelect();
  initBookingForm();
  initFaq();
});
