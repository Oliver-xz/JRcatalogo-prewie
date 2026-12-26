const productos = [
  {
    nombre: "Pomo de Palanca Universal (Kit con 3 tapas y adaptadores)",
    clave: "PR-UNIV-01",
    categoria: "Perillas",
    marca: "Universal",
    modelo: "Estándar universal (5 y 6 velocidades)",
    menudeo: "$260 MXN",
    mayoreo: "$165 MXN",
    imagen: "img/pomo-universal.jpeg"
  },
  {
    nombre: "Pomo Estilo Pelota de Golf (Varios Colores)",
    clave: "PR-VW-GOLF",
    categoria: "Perillas",
    marca: "Volkswagen",
    modelo: "MK1 / MK2 / MK3",
    menudeo: "$180 MXN",
    mayoreo: "$110 MXN",
    imagen: "img/pomo-golf-vw.jpeg"
  },
  {
    nombre: "Funda y Perilla Negra",
    clave: "PR-CHV-01",
    categoria: "Perillas y Fundas",
    marca: "Chevrolet",
    modelo: "Chevy C1 / Corsa / Meriva",
    menudeo: "$240 MXN",
    mayoreo: "$155 MXN",
    imagen: "img/funda-perilla-chevy.jpeg"
  },
  {
    nombre: "Pomo y Funda con Marco Base",
    clave: "PR-VW-A4",
    categoria: "Perillas y Fundas",
    marca: "Volkswagen",
    modelo: "Jetta A4 / Clásico (plata, negro, cromado o rojo)",
    menudeo: "$320 MXN",
    mayoreo: "$215 MXN",
    imagen: "img/pomo-a4-clasico.jpeg"
  },
  {
    nombre: "Pomo de Palanca Individual (Colores)",
    clave: "PR-CHV-02",
    categoria: "Perillas",
    marca: "Chevrolet",
    modelo: "Chevy (azul, rojo, cromado o negro)",
    menudeo: "$150 MXN",
    mayoreo: "$90 MXN",
    imagen: "img/pomo-a4-clasico.jpeg"
  },
  {
    nombre: "Funda y Perilla con Base Cromada",
    clave: "PR-VW-VNT",
    categoria: "Perillas y Fundas",
    marca: "Volkswagen",
    modelo: "Vento (5 vel. con R arriba)",
    menudeo: "$350 MXN",
    mayoreo: "$235 MXN",
    imagen: "img/funda-perilla-vento.jpeg"
  }
];

const grid = document.getElementById("catalogGrid");
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");
const modalBackdrop = document.getElementById("modalBackdrop");
const closeModal = document.getElementById("closeModal");

function renderProductos() {
  const q = searchInput.value.toLowerCase().trim();
  const filtro = filterSelect.value;

  const filtrados = productos.filter(p => {
    const coincideTexto =
      p.nombre.toLowerCase().includes(q) ||
      p.clave.toLowerCase().includes(q) ||
      p.modelo.toLowerCase().includes(q) ||
      p.marca.toLowerCase().includes(q);

    const coincideFiltro =
      filtro === "todos" ||
      p.categoria === filtro ||
      p.marca === filtro;

    return coincideTexto && coincideFiltro;
  });

  if (filtrados.length === 0) {
    grid.innerHTML = `<div class="empty-msg">No se encontraron productos con esa búsqueda.</div>`;
    return;
  }

  grid.innerHTML = filtrados.map(p => `
    <article class="card" onclick="abrirDetalle('${p.clave}')">
      <div class="card-img-wrap">
        <img src="${p.imagen}" alt="${p.nombre}" onerror="this.alt='Guarda la foto en ${p.imagen}'" />
      </div>
      <div class="card-body">
        <h3 class="card-title">${p.nombre}</h3>
        <div class="card-meta">
          <span class="card-price">${p.menudeo}</span>
          <span class="card-code">${p.clave}</span>
        </div>
        <div class="card-model">Compatible: ${p.modelo}</div>
      </div>
    </article>
  `).join("");
}

function abrirDetalle(clave) {
  const p = productos.find(item => item.clave === clave);
  if (!p) return;

  document.getElementById("mImg").src = p.imagen;
  document.getElementById("mImg").alt = p.nombre;
  document.getElementById("mNombre").textContent = p.nombre;
  document.getElementById("mClave").textContent = p.clave;
  document.getElementById("mCategoria").textContent = p.categoria;
  document.getElementById("mMarca").textContent = p.marca || "N/A";
  document.getElementById("mModelo").textContent = p.modelo;
  document.getElementById("mMenudeo").textContent = p.menudeo;
  document.getElementById("mMayoreo").textContent = p.mayoreo;

  modalBackdrop.classList.add("open");
}

closeModal.addEventListener("click", () => modalBackdrop.classList.remove("open"));
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) modalBackdrop.classList.remove("open");
});

searchInput.addEventListener("input", renderProductos);
filterSelect.addEventListener("change", renderProductos);

renderProductos();