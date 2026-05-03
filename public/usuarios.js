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
async function cargarUsuarios() {
  const res = await fetch(`${API}/usuarios`);
  const usuarios = await res.json();
  const lista = document.getElementById('lista-usuarios');
  if (usuarios.length === 0) {
    lista.innerHTML = '<p style="color:#718096">No hay usuarios registrados.</p>';
    return;
  }
  lista.innerHTML = `
    <table class="tabla">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Cédula</th>
          <th>Email</th>
          <th>Rol</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
        ${usuarios.map(u => `
          <tr>
            <td>${u.nombre}</td>
            <td>${u.cedula}</td>
            <td>${u.email}</td>
            <td><span class="badge badge-azul">${u.rol}</span></td>
            <td><button class="btn-eliminar" onclick="eliminarUsuario('${u._id}')">Eliminar</button></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

async function crearUsuario() {
  const datos = {
    nombre: document.getElementById('nombre').value.trim(),
    cedula: document.getElementById('cedula').value.trim(),
    email: document.getElementById('email').value.trim(),
    telefono: document.getElementById('telefono').value.trim(),
    rol: document.getElementById('rol').value
  };

  if (!datos.nombre || !datos.cedula || !datos.email) {
    alert('Nombre, cédula y email son obligatorios');
    return;
  }

  const res = await fetch(`${API}/usuarios`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos)
  });

  if (res.ok) {
    document.getElementById('nombre').value = '';
    document.getElementById('cedula').value = '';
    document.getElementById('email').value = '';
    document.getElementById('telefono').value = '';
    cargarUsuarios();
    alert('✅ Usuario registrado');
  } else {
    const err = await res.json();
    alert('❌ Error: ' + err.mensaje);
  }
}

async function eliminarUsuario(id) {
  if (!confirm('¿Seguro que deseas eliminar este usuario?')) return;
  await fetch(`${API}/usuarios/${id}`, { method: 'DELETE' });
  cargarUsuarios();
}

cargarUsuarios();