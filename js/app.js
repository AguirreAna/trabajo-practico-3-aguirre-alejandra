const API_BASE = "https://thesimpsonsapi.com/api/characters";
const CDN_BASE = "https://cdn.thesimpsonsapi.com/500";
let personajes = [];

async function fetchPersonajes() {
    try {
        const response = await fetch(API_BASE);
        const data = await response.json();
        personajes = data.results || [];
        renderPersonajes(personajes);
    } catch (error) {
        console.error("Error fetching personajes:", error);
        document.getElementById("personajes-container").innerHTML =
            "<p class= 'text-center text-danger'>error al cargar los personajes</p>";
    }
}

function renderPersonajes(lista) {
  const container = document.getElementById("charactersContainer");
  container.innerHTML = "";
  lista.forEach(p => {
    const card = `
      <div class="col-md-3 mb-3">
        <div class="card h-100 shadow-sm">
          <img src="${CDN_BASE}/character/${p.id}.webp" class="card-img-top" alt="${p.name}">
          <div class="card-body">
            <h5 class="card-title">${p.name}</h5>
            <p>Ocupación: ${p.occupation}</p>
            <p>Estado: ${p.status}</p>
            <div class="d-flex gap-2">
              <button class="btn btn-info flex-fill" onclick="verDetalle(${p.id})">Ver detalle</button>
              <button class="btn btn-danger flex-fill" onclick="eliminarPersonaje(${p.id})">Eliminar</button>
            </div>
          </div>
        </div>
      </div>`;
    container.innerHTML += card;
  });
}


function filtrarPersonajes() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  if (!query) {
    document.getElementById("charactersContainer").innerHTML =
      "<p class='text-center text-warning'>Ingrese un nombre para buscar.</p>";
    return;
  }
  const filtrados = personajes.filter(p => p.name.toLowerCase().includes(query));
  if (filtrados.length === 0) {
    document.getElementById("charactersContainer").innerHTML =
      "<p class='text-center text-danger'>No se encontraron resultados.</p>";
  } else {
    renderPersonajes(filtrados);
  }
}

document.getElementById("searchBtn").addEventListener("click", filtrarPersonajes);


function eliminarPersonaje(id) {
  personajes = personajes.filter(p => p.id !== id);
  renderPersonajes(personajes);
}


async function verDetalle(id) {
  try {
    const res = await fetch(`${API_BASE}/${id}`);
    const detalle = await res.json();

    document.getElementById("modalTitle").textContent = detalle.name;
    document.getElementById("modalBody").innerHTML = `
      <img src="${CDN_BASE}/character/${detalle.id}.webp" class="img-fluid mb-3">
      <p><strong>Edad:</strong> ${detalle.age || "N/D"}</p>
      <p><strong>Nacimiento:</strong> ${detalle.birth || "N/D"}</p>
      <p><strong>Género:</strong> ${detalle.gender}</p>
      <p><strong>Ocupación:</strong> ${detalle.occupation}</p>
      <p><strong>Estado:</strong> ${detalle.status}</p>
      <p><strong>Frase:</strong> "${detalle.phrases?.[0] || "Sin frase"}"</p>
    `;

    new bootstrap.Modal(document.getElementById("characterModal")).show();
  } catch (error) {
    console.error("Error al cargar detalle:", error);
    document.getElementById("modalBody").innerHTML =
      "<p class='text-center text-danger'>Error al cargar detalle.</p>";
  }
}


fetchPersonajes();