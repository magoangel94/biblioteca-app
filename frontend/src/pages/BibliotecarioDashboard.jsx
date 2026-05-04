import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import toast from 'react-hot-toast';
import {
  BookOpen, Users, LogOut, Plus, Pencil, Trash2,
  Search, ToggleLeft, ToggleRight, X, Save, BookMarked,
  CheckCircle, XCircle, ShieldCheck, User
} from 'lucide-react';

// ── Modal de Libro ─────────────────────────────────────────────
function BookModal({ book, onClose, onSave }) {
  const [form, setForm] = useState(book || {
    titulo: '', autor: '', isbn: '', categoria: '',
    descripcion: '', cantidad: 1, disponible: true
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (book?._id) {
        const { data } = await API.put(`/books/${book._id}`, form);
        onSave(data, 'edit');
        toast.success('Libro actualizado');
      } else {
        const { data } = await API.post('/books', form);
        onSave(data, 'add');
        toast.success('Libro agregado');
      }
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al guardar');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{book?._id ? 'Editar libro' : 'Agregar libro'}</h3>
          <button className="modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-row">
            <div className="field-group">
              <label>Título *</label>
              <input value={form.titulo} onChange={e => setForm({...form, titulo: e.target.value})} required placeholder="Título del libro" />
            </div>
            <div className="field-group">
              <label>Autor *</label>
              <input value={form.autor} onChange={e => setForm({...form, autor: e.target.value})} required placeholder="Nombre del autor" />
            </div>
          </div>
          <div className="form-row">
            <div className="field-group">
              <label>ISBN</label>
              <input value={form.isbn} onChange={e => setForm({...form, isbn: e.target.value})} placeholder="978-..." />
            </div>
            <div className="field-group">
              <label>Categoría</label>
              <input value={form.categoria} onChange={e => setForm({...form, categoria: e.target.value})} placeholder="Literatura, Ciencia..." />
            </div>
          </div>
          <div className="field-group">
            <label>Descripción</label>
            <textarea value={form.descripcion} onChange={e => setForm({...form, descripcion: e.target.value})} rows={3} placeholder="Breve descripción del libro..." />
          </div>
          <div className="form-row">
            <div className="field-group">
              <label>Cantidad de ejemplares</label>
              <input type="number" min="0" value={form.cantidad} onChange={e => setForm({...form, cantidad: Number(e.target.value)})} />
            </div>
            <div className="field-group">
              <label>Disponibilidad</label>
              <div className="toggle-field">
                <button type="button" className={`toggle-btn ${form.disponible ? 'on' : 'off'}`}
                  onClick={() => setForm({...form, disponible: !form.disponible})}>
                  {form.disponible ? <><ToggleRight size={22}/> Disponible</> : <><ToggleLeft size={22}/> No disponible</>}
                </button>
              </div>
            </div>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn-save" disabled={saving}>
              {saving ? <span className="spinner" /> : <><Save size={16}/> Guardar</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Modal de Usuario ───────────────────────────────────────────
function UserModal({ user: editUser, onClose, onSave }) {
  const [form, setForm] = useState({
    nombre: editUser?.nombre || '',
    email: editUser?.email || '',
    rol: editUser?.rol || 'lector',
    activo: editUser?.activo ?? true,
    password: ''
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = { ...form };
    if (!payload.password) delete payload.password;
    try {
      const { data } = await API.put(`/users/${editUser._id}`, payload);
      onSave(data);
      toast.success('Usuario actualizado');
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al actualizar');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Editar usuario</h3>
          <button className="modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-row">
            <div className="field-group">
              <label>Nombre</label>
              <input value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} required />
            </div>
            <div className="field-group">
              <label>Email</label>
              <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
            </div>
          </div>
          <div className="form-row">
            <div className="field-group">
              <label>Rol</label>
              <select value={form.rol} onChange={e => setForm({...form, rol: e.target.value})}>
                <option value="lector">Lector</option>
                <option value="bibliotecario">Bibliotecario</option>
              </select>
            </div>
            <div className="field-group">
              <label>Estado</label>
              <select value={form.activo} onChange={e => setForm({...form, activo: e.target.value === 'true'})}>
                <option value="true">Activo</option>
                <option value="false">Inactivo</option>
              </select>
            </div>
          </div>
          <div className="field-group">
            <label>Nueva contraseña <small>(dejar vacío para no cambiar)</small></label>
            <input type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} placeholder="••••••••" />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn-save" disabled={saving}>
              {saving ? <span className="spinner" /> : <><Save size={16}/> Guardar</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Dashboard Principal ────────────────────────────────────────
export default function BibliotecarioDashboard() {
  const { user, logout } = useAuth();
  const [tab, setTab]         = useState('books');
  const [books, setBooks]     = useState([]);
  const [users, setUsers]     = useState([]);
  const [search, setSearch]   = useState('');
  const [loading, setLoading] = useState(true);
  const [bookModal, setBookModal] = useState(null); // null | 'new' | bookObj
  const [userModal, setUserModal] = useState(null);

  useEffect(() => {
    const loadAll = async () => {
      try {
        const [bRes, uRes] = await Promise.all([API.get('/books'), API.get('/users')]);
        setBooks(bRes.data);
        setUsers(uRes.data);
      } catch {
        toast.error('Error al cargar datos');
      } finally {
        setLoading(false);
      }
    };
    loadAll();
  }, []);

  // ── Libros ─────────────────────────────────────────────────
  const handleBookSave = (data, type) => {
    if (type === 'add') setBooks(prev => [data, ...prev]);
    else setBooks(prev => prev.map(b => b._id === data._id ? data : b));
  };

  const handleDeleteBook = async (id) => {
    if (!confirm('¿Eliminar este libro?')) return;
    try {
      await API.delete(`/books/${id}`);
      setBooks(prev => prev.filter(b => b._id !== id));
      toast.success('Libro eliminado');
    } catch { toast.error('Error al eliminar'); }
  };

  const handleToggle = async (id) => {
    try {
      const { data } = await API.patch(`/books/${id}/toggle`);
      setBooks(prev => prev.map(b => b._id === id ? data : b));
      toast.success(`Libro ${data.disponible ? 'habilitado' : 'deshabilitado'}`);
    } catch { toast.error('Error al cambiar disponibilidad'); }
  };

  // ── Usuarios ───────────────────────────────────────────────
  const handleUserSave = (data) => {
    setUsers(prev => prev.map(u => u._id === data._id ? data : u));
  };

  const handleDeleteUser = async (id) => {
    if (!confirm('¿Eliminar este usuario?')) return;
    try {
      await API.delete(`/users/${id}`);
      setUsers(prev => prev.filter(u => u._id !== id));
      toast.success('Usuario eliminado');
    } catch { toast.error('Error al eliminar'); }
  };

  const filteredBooks = books.filter(b =>
    b.titulo.toLowerCase().includes(search.toLowerCase()) ||
    b.autor.toLowerCase().includes(search.toLowerCase())
  );

  const filteredUsers = users.filter(u =>
    u.nombre.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-brand">
          <BookOpen size={24} />
          <span>Biblioteca</span>
          <span className="admin-badge">Admin</span>
        </div>
        <div className="navbar-tabs">
          <button className={`nav-tab ${tab === 'books' ? 'active' : ''}`} onClick={() => { setTab('books'); setSearch(''); }}>
            <BookOpen size={16} /> Libros
          </button>
          <button className={`nav-tab ${tab === 'users' ? 'active' : ''}`} onClick={() => { setTab('users'); setSearch(''); }}>
            <Users size={16} /> Usuarios
          </button>
        </div>
        <div className="navbar-user">
          <div className="user-badge">
            <span className="user-avatar bibliotecario">{user.nombre[0].toUpperCase()}</span>
            <div>
              <p className="user-name">{user.nombre}</p>
              <p className="user-rol">Bibliotecario</p>
            </div>
          </div>
          <button className="btn-logout" onClick={logout}><LogOut size={18} /></button>
        </div>
      </nav>

      {/* Stats */}
      <div className="stats-bar">
        <div className="stat-item"><BookMarked size={20} /><div><p className="stat-num">{books.length}</p><p className="stat-label">Total libros</p></div></div>
        <div className="stat-item"><CheckCircle size={20} /><div><p className="stat-num">{books.filter(b=>b.disponible).length}</p><p className="stat-label">Disponibles</p></div></div>
        <div className="stat-item"><XCircle size={20} /><div><p className="stat-num">{books.filter(b=>!b.disponible).length}</p><p className="stat-label">No disponibles</p></div></div>
        <div className="stat-item"><Users size={20} /><div><p className="stat-num">{users.length}</p><p className="stat-label">Usuarios</p></div></div>
        <div className="stat-item"><ShieldCheck size={20} /><div><p className="stat-num">{users.filter(u=>u.rol==='bibliotecario').length}</p><p className="stat-label">Bibliotecarios</p></div></div>
        <div className="stat-item"><User size={20} /><div><p className="stat-num">{users.filter(u=>u.rol==='lector').length}</p><p className="stat-label">Lectores</p></div></div>
      </div>

      {/* Toolbar */}
      <div className="controls">
        <div className="search-wrap">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder={tab === 'books' ? 'Buscar libro...' : 'Buscar usuario...'}
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="search-input"
          />
        </div>
        {tab === 'books' && (
          <button className="btn-add" onClick={() => setBookModal('new')}>
            <Plus size={16} /> Agregar libro
          </button>
        )}
      </div>

      {loading ? (
        <div className="loading-grid">{[...Array(6)].map((_,i)=><div key={i} className="book-skeleton"/>)}</div>
      ) : tab === 'books' ? (
        /* ── Tabla de Libros ── */
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Título</th>
                <th>Autor</th>
                <th>Categoría</th>
                <th>Cantidad</th>
                <th>Disponibilidad</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredBooks.map(book => (
                <tr key={book._id}>
                  <td><span className="td-title">{book.titulo}</span></td>
                  <td>{book.autor}</td>
                  <td><span className="cat-tag">{book.categoria}</span></td>
                  <td>{book.cantidad}</td>
                  <td>
                    <button className={`toggle-disp ${book.disponible ? 'on' : 'off'}`} onClick={() => handleToggle(book._id)}>
                      {book.disponible ? <><ToggleRight size={18}/> Disponible</> : <><ToggleLeft size={18}/> No disponible</>}
                    </button>
                  </td>
                  <td>
                    <div className="action-btns">
                      <button className="btn-icon edit" onClick={() => setBookModal(book)} title="Editar"><Pencil size={15}/></button>
                      <button className="btn-icon delete" onClick={() => handleDeleteBook(book._id)} title="Eliminar"><Trash2 size={15}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredBooks.length === 0 && (
            <div className="empty-state"><BookOpen size={40} strokeWidth={1}/><p>No hay libros con ese criterio</p></div>
          )}
        </div>
      ) : (
        /* ── Tabla de Usuarios ── */
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Email</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(u => (
                <tr key={u._id}>
                  <td>
                    <div className="user-cell">
                      <span className={`mini-avatar ${u.rol === 'bibliotecario' ? 'bibliotecario' : ''}`}>{u.nombre[0].toUpperCase()}</span>
                      {u.nombre}
                    </div>
                  </td>
                  <td>{u.email}</td>
                  <td><span className={`rol-tag ${u.rol}`}>{u.rol}</span></td>
                  <td><span className={`estado-tag ${u.activo ? 'activo' : 'inactivo'}`}>{u.activo ? 'Activo' : 'Inactivo'}</span></td>
                  <td>
                    <div className="action-btns">
                      <button className="btn-icon edit" onClick={() => setUserModal(u)} title="Editar"><Pencil size={15}/></button>
                      <button className="btn-icon delete" onClick={() => handleDeleteUser(u._id)} title="Eliminar"><Trash2 size={15}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredUsers.length === 0 && (
            <div className="empty-state"><Users size={40} strokeWidth={1}/><p>No hay usuarios con ese criterio</p></div>
          )}
        </div>
      )}

      {/* Modales */}
      {bookModal && (
        <BookModal
          book={bookModal === 'new' ? null : bookModal}
          onClose={() => setBookModal(null)}
          onSave={handleBookSave}
        />
      )}
      {userModal && (
        <UserModal
          user={userModal}
          onClose={() => setUserModal(null)}
          onSave={handleUserSave}
        />
      )}
    </div>
  );
}