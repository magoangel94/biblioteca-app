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

async function cargarSelectores() {
  const [librosRes, usuariosRes] = await Promise.all([
    fetch(`${API}/libros`),
    fetch(`${API}/usuarios`)
  ]);
  const libros = await librosRes.json();
  const usuarios = await usuariosRes.json();

  const libroSelect = document.getElementById('libro-select');
  libros.filter(l => l.disponible).forEach(l => {
    libroSelect.innerHTML += `<option value="${l._id}">${l.titulo} — ${l.autor}</option>`;
  });

  const usuarioSelect = document.getElementById('usuario-select');
  usuarios.forEach(u => {
    usuarioSelect.innerHTML += `<option value="${u._id}">${u.nombre} (${u.cedula})</option>`;
  });
}

async function cargarPrestamos() {
  const res = await fetch(`${API}/prestamos/activos`);
  const prestamos = await res.json();
  const lista = document.getElementById('lista-prestamos');

  if (prestamos.length === 0) {
    lista.innerHTML = '<p style="color:#718096">No hay préstamos activos.</p>';
    return;
  }

  lista.innerHTML = `
    <table class="tabla">
      <thead>
        <tr>
          <th>Libro</th>
          <th>Usuario</th>
          <th>Devolución</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
        ${prestamos.map(p => `
          <tr>
            <td>${p.libro?.titulo || 'N/A'}</td>
            <td>${p.usuario?.nombre || 'N/A'}</td>
            <td>${new Date(p.fechaDevolucion).toLocaleDateString('es-CO')}</td>
            <td><button class="btn-devolver" onclick="devolverLibro('${p._id}')">Devolver</button></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

async function crearPrestamo() {
  const libroId = document.getElementById('libro-select').value;
  const usuarioId = document.getElementById('usuario-select').value;
  const fecha = document.getElementById('fecha-devolucion').value;

  if (!libroId || !usuarioId || !fecha) {
    alert('Completa todos los campos');
    return;
  }

  const res = await fetch(`${API}/prestamos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      libro: libroId,
      usuario: usuarioId,
      fechaDevolucion: fecha
    })
  });

  if (res.ok) {
    alert('✅ Préstamo registrado');
    location.reload();
  } else {
    const err = await res.json();
    alert('❌ Error: ' + err.mensaje);
  }
}

async function devolverLibro(id) {
  if (!confirm('¿Confirmar devolución del libro?')) return;
  await fetch(`${API}/prestamos/devolver/${id}`, { method: 'PUT' });
  alert('✅ Libro devuelto');
  cargarPrestamos();
}

cargarSelectores();
cargarPrestamos();