const API = '/api';

// Verificar que el usuario esté logueado
const token = localStorage.getItem('token');
if (!token) window.location.href = '/login.html';

const usuario = JSON.parse(localStorage.getItem('usuario'));

// Función helper para fetch con token
async function apiFetch(url, opciones = {}) {
  const res = await fetch(url, {
    ...opciones,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...opciones.headers
    }
  });
  if (res.status === 401) {
    localStorage.clear();
    window.location.href = '/login.html';
  }
  return res;
}

async function cargarLibros() {
  const res = await fetch(`${API}/libros`);
  const libros = await res.json();
  mostrarLibros(libros);
}

async function buscarLibros() {
  const q = document.getElementById('busqueda').value.trim();
  if (!q) return cargarLibros();
  const res = await fetch(`${API}/libros/buscar?q=${q}`);
  const libros = await res.json();
  mostrarLibros(libros);
}

function mostrarLibros(libros) {
  const lista = document.getElementById('lista-libros');
  document.getElementById('total').textContent = `(${libros.length})`;
  if (libros.length === 0) {
    lista.innerHTML = '<p style="color:#718096">No se encontraron libros.</p>';
    return;
  }
  lista.innerHTML = libros.map(libro => `
    <div class="libro-card">
      <h3>${libro.titulo}</h3>
      <p>${libro.autor}</p>
      <span class="badge badge-azul">${libro.categoria}</span>
      <span class="badge ${libro.disponible ? 'badge-verde' : 'badge-rojo'}">
        ${libro.disponible ? 'Disponible' : 'Prestado'}
      </span>
      <p>Stock: ${libro.stock}</p>
      <button class="btn-eliminar" onclick="eliminarLibro('${libro._id}')">Eliminar</button>
    </div>
  `).join('');
}

async function crearLibro() {
  const datos = {
    titulo: document.getElementById('titulo').value.trim(),
    autor: document.getElementById('autor').value.trim(),
    categoria: document.getElementById('categoria').value,
    stock: parseInt(document.getElementById('stock').value)
  };

  if (!datos.titulo || !datos.autor) {
    alert('El título y el autor son obligatorios');
    return;
  }

  const res = await fetch(`${API}/libros`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos)
  });

  if (res.ok) {
    document.getElementById('titulo').value = '';
    document.getElementById('autor').value = '';
    document.getElementById('stock').value = '1';
    cargarLibros();
    alert('✅ Libro agregado exitosamente');
  } else {
    const err = await res.json();
    alert('❌ Error: ' + err.mensaje);
  }
}

async function eliminarLibro(id) {
  if (!confirm('¿Seguro que deseas eliminar este libro?')) return;
  await fetch(`${API}/libros/${id}`, { method: 'DELETE' });
  cargarLibros();
}

cargarLibros();