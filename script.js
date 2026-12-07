(() => {
  'use strict';

  /* ----------------------------------------------------------
     Cars – edit this list to change what the site shows.
     (Sample data. Keep it to 10 cars or fewer.)
     ---------------------------------------------------------- */
  const cars = [
    { id: 1, make: 'Volkswagen', model: 'Passat B8',     year: 2017, km: 168000, fuel: 'Diesel', gearbox: 'Automatic', engine: '2.0 TDI, 150 hp',  body: 'Estate',    colorName: 'Graphite', color: '#3b4552', price: 14900, city: 'Chișinău' },
    { id: 2, make: 'Skoda',      model: 'Octavia',       year: 2016, km: 182000, fuel: 'Diesel', gearbox: 'Manual',    engine: '1.6 TDI, 115 hp',  body: 'Sedan',     colorName: 'Silver',   color: '#b9c0c9', price: 9800,  city: 'Bălți' },
    { id: 3, make: 'Dacia',      model: 'Duster',        year: 2019, km: 74000,  fuel: 'Petrol', gearbox: 'Manual',    engine: '1.0 TCe, 100 hp',  body: 'SUV',       colorName: 'Sand',     color: '#8a7a68', price: 11500, city: 'Chișinău' },
    { id: 4, make: 'Toyota',     model: 'Corolla',       year: 2018, km: 96000,  fuel: 'Hybrid', gearbox: 'Automatic', engine: '1.8 Hybrid, 122 hp', body: 'Hatchback', colorName: 'White',    color: '#f1f3f5', price: 13200, city: 'Chișinău' },
    { id: 5, make: 'BMW',        model: '320d (F30)',    year: 2015, km: 205000, fuel: 'Diesel', gearbox: 'Automatic', engine: '2.0d, 184 hp',     body: 'Sedan',     colorName: 'Dark blue', color: '#1f3250', price: 12700, city: 'Chișinău' },
    { id: 6, make: 'Renault',    model: 'Megane',        year: 2017, km: 131000, fuel: 'Diesel', gearbox: 'Manual',    engine: '1.5 dCi, 110 hp',  body: 'Hatchback', colorName: 'Dark red', color: '#8c3a3a', price: 8400,  city: 'Cahul' },
    { id: 7, make: 'Ford',       model: 'Focus',         year: 2015, km: 149000, fuel: 'Petrol', gearbox: 'Manual',    engine: '1.6, 125 hp',      body: 'Hatchback', colorName: 'Steel blue', color: '#5f7d99', price: 6900, city: 'Bălți' },
    { id: 8, make: 'Hyundai',    model: 'Tucson',        year: 2018, km: 118000, fuel: 'Diesel', gearbox: 'Automatic', engine: '1.7 CRDi, 141 hp', body: 'SUV',       colorName: 'Dark grey', color: '#4a5560', price: 15600, city: 'Chișinău' },
    { id: 9, make: 'Audi',       model: 'A4',            year: 2010, km: 118000, fuel: 'Diesel', gearbox: 'Manual',    engine: '2.0 TDI, 234 hp',  body: 'Sedan',     colorName: 'Silver', color: '#b9c0c9', price: 15600, city: 'Chișinău' }
  ];

  /* ---------- Helpers ---------- */
  const $ = (id) => document.getElementById(id);
  const fmt = (n) => n.toLocaleString('en-US');
  const money = (n) => '€ ' + fmt(n);

  const carSvg = (hex, label) => `
    <svg viewBox="0 0 190 80" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 58v-8c0-4 3-7 7-8l24-6 20-18c2-2 5-3 8-3h52c4 0 7 1 10 4l18 17 20 5c4 1 7 4 7 8v9z"
            fill="${hex}" stroke="rgba(0,0,0,.22)" stroke-width="1"/>
      <path d="M50 36 66 21h20v15zM92 21h30l8 3 14 12H92z" fill="rgba(255,255,255,.4)"/>
      <circle cx="50" cy="60" r="12" fill="#1d2a3a"/><circle cx="50" cy="60" r="5" fill="#cfd6de"/>
      <circle cx="140" cy="60" r="12" fill="#1d2a3a"/><circle cx="140" cy="60" r="5" fill="#cfd6de"/>
    </svg>`;

  /* ---------- Elements ---------- */
  const grid = $('carGrid');
  const emptyState = $('emptyState');
  const resultCount = $('resultCount');
  const fMake = $('fMake');
  const fFuel = $('fFuel');
  const fPrice = $('fPrice');

  /* ---------- Fill the filter menus from the car list ---------- */
  const unique = (key) => [...new Set(cars.map((c) => c[key]))].sort();
  unique('make').forEach((m) => fMake.add(new Option(m, m)));
  unique('fuel').forEach((f) => fFuel.add(new Option(f, f)));

  /* ---------- Render the cards ---------- */
  function render(list) {
    grid.innerHTML = list.map((c) => `
      <div class="col">
        <article class="card cv-card h-100">
          <div class="cv-thumb">${carSvg(c.color, c.make + ' ' + c.model)}</div>
          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between align-items-start gap-2 mb-3">
              <h3 class="h6 mb-0">${c.make} ${c.model}</h3>
              <span class="cv-price">${money(c.price)}</span>
            </div>
            <dl class="cv-meta mb-3">
              <div><dt>Year</dt><dd>${c.year}</dd></div>
              <div><dt>Mileage</dt><dd>${fmt(c.km)} km</dd></div>
              <div><dt>Fuel</dt><dd>${c.fuel}</dd></div>
              <div><dt>Gearbox</dt><dd>${c.gearbox}</dd></div>
            </dl>
            <button type="button" class="btn btn-outline-primary btn-sm mt-auto" data-car="${c.id}">View details</button>
          </div>
        </article>
      </div>`).join('');

    emptyState.classList.toggle('d-none', list.length > 0);
    resultCount.textContent = list.length === cars.length
      ? `${list.length} cars`
      : `${list.length} of ${cars.length} cars match your filters`;
  }

  /* ---------- Filtering ---------- */
  function applyFilters() {
    const maxPrice = Number(fPrice.value) || Infinity;
    render(cars.filter((c) =>
      (!fMake.value || c.make === fMake.value) &&
      (!fFuel.value || c.fuel === fFuel.value) &&
      c.price <= maxPrice
    ));
  }

  function resetFilters() {
    fMake.value = '';
    fFuel.value = '';
    fPrice.value = '';
    applyFilters();
  }

  [fMake, fFuel, fPrice].forEach((el) => el.addEventListener('change', applyFilters));
  $('resetBtn').addEventListener('click', resetFilters);
  $('emptyReset').addEventListener('click', resetFilters);

  // Pressing "Show cars" applies the filters and scrolls to the list
  $('finderForm').addEventListener('submit', (e) => {
    e.preventDefault();
    applyFilters();
    $('cars').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- Details modal ---------- */
  const modalEl = $('carModal');
  const modal = bootstrap.Modal.getOrCreateInstance(modalEl);

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-car]');
    if (!btn) return;
    const car = cars.find((c) => c.id === Number(btn.dataset.car));
    if (!car) return;

    const name = `${car.make} ${car.model}`;
    $('carModalTitle').textContent = name;
    $('modalImage').innerHTML = carSvg(car.color, name);
    $('modalPrice').textContent = money(car.price);

    const specs = [
      ['Year', car.year],
      ['Mileage', fmt(car.km) + ' km'],
      ['Fuel', car.fuel],
      ['Gearbox', car.gearbox],
      ['Engine', car.engine],
      ['Body', car.body],
      ['Colour', car.colorName],
      ['Location', car.city]
    ];
    $('modalSpecs').innerHTML = specs
      .map(([k, v]) => `<dt class="col-5">${k}</dt><dd class="col-7">${v}</dd>`)
      .join('');

    const subject = encodeURIComponent(`Question about ${name} (${car.year})`);
    $('modalInquiry').href = `mailto:hello@carvio.md?subject=${subject}`;

    modal.show();
  });

  /* ---------- Small extras ---------- */
  // Close the mobile menu after choosing a link
  const nav = $('mainNav');
  nav.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      if (nav.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(nav).hide();
    });
  });

  $('year').textContent = new Date().getFullYear();

  // First render
  applyFilters();
})();