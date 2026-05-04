import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import toast from 'react-hot-toast';
import { BookOpen, Search, LogOut, BookMarked, CheckCircle, XCircle, Filter } from 'lucide-react';

export default function LectorDashboard() {
  const { user, logout } = useAuth();
  const [books, setBooks]       = useState([]);
  const [search, setSearch]     = useState('');
  const [categoria, setCategoria] = useState('Todas');
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    API.get('/books')
      .then(({ data }) => setBooks(data))
      .catch(() => toast.error('Error al cargar libros'))
      .finally(() => setLoading(false));
  }, []);

  const categorias = ['Todas', ...new Set(books.map(b => b.categoria).filter(Boolean))].sort();

  const filtrados = books.filter(b => {
    const matchSearch = b.titulo.toLowerCase().includes(search.toLowerCase()) ||
                        b.autor.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoria === 'Todas' || b.categoria === categoria;
    return matchSearch && matchCat;
  });

  const handleSolicitar = (book) => {
    if (!book.disponible) {
      toast.error('Este libro no está disponible actualmente');
      return;
    }
    toast.success(`📚 Solicitud enviada para "${book.titulo}"`, { duration: 3000 });
  };

  return (
    <div className="dashboard">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-brand">
          <BookOpen size={24} />
          <span>Biblioteca</span>
        </div>
        <div className="navbar-user">
          <div className="user-badge">
            <span className="user-avatar">{user.nombre[0].toUpperCase()}</span>
            <div>
              <p className="user-name">{user.nombre}</p>
              <p className="user-rol">Lector</p>
            </div>
          </div>
          <button className="btn-logout" onClick={logout} title="Cerrar sesión">
            <LogOut size={18} />
          </button>
        </div>
      </nav>

      {/* Hero stats */}
      <div className="stats-bar">
        <div className="stat-item">
          <BookMarked size={20} />
          <div>
            <p className="stat-num">{books.length}</p>
            <p className="stat-label">Total libros</p>
          </div>
        </div>
        <div className="stat-item">
          <CheckCircle size={20} />
          <div>
            <p className="stat-num">{books.filter(b => b.disponible).length}</p>
            <p className="stat-label">Disponibles</p>
          </div>
        </div>
        <div className="stat-item">
          <XCircle size={20} />
          <div>
            <p className="stat-num">{books.filter(b => !b.disponible).length}</p>
            <p className="stat-label">No disponibles</p>
          </div>
        </div>
        <div className="stat-item">
          <Filter size={20} />
          <div>
            <p className="stat-num">{categorias.length - 1}</p>
            <p className="stat-label">Categorías</p>
          </div>
        </div>
      </div>

      {/* Controles */}
      <div className="controls">
        <div className="search-wrap">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Buscar por título o autor..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="category-filters">
          {categorias.map(cat => (
            <button
              key={cat}
              className={`cat-btn ${categoria === cat ? 'active' : ''}`}
              onClick={() => setCategoria(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid de libros */}
      {loading ? (
        <div className="loading-grid">
          {[...Array(8)].map((_, i) => <div key={i} className="book-skeleton" />)}
        </div>
      ) : (
        <>
          <p className="results-count">{filtrados.length} libro{filtrados.length !== 1 ? 's' : ''} encontrado{filtrados.length !== 1 ? 's' : ''}</p>
          <div className="books-grid">
            {filtrados.map(book => (
              <div key={book._id} className={`book-card ${!book.disponible ? 'unavailable' : ''}`}>
                <div className="book-cover">
                  <div className="book-cover-inner">
                    <BookOpen size={32} strokeWidth={1} />
                    <span className="book-cat-badge">{book.categoria}</span>
                  </div>
                  <div className={`availability-tag ${book.disponible ? 'available' : 'not-available'}`}>
                    {book.disponible ? '✓ Disponible' : '✗ No disponible'}
                  </div>
                </div>
                <div className="book-info">
                  <h3 className="book-title">{book.titulo}</h3>
                  <p className="book-author">{book.autor}</p>
                  {book.descripcion && <p className="book-desc">{book.descripcion}</p>}
                  <div className="book-footer">
                    <span className="book-quantity">
                      <BookMarked size={13} /> {book.cantidad} ejemplar{book.cantidad !== 1 ? 'es' : ''}
                    </span>
                    <button
                      className={`btn-solicitar ${!book.disponible ? 'disabled' : ''}`}
                      onClick={() => handleSolicitar(book)}
                    >
                      {book.disponible ? 'Solicitar' : 'No disponible'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {filtrados.length === 0 && (
            <div className="empty-state">
              <BookOpen size={48} strokeWidth={1} />
              <p>No se encontraron libros con ese criterio</p>
              <button onClick={() => { setSearch(''); setCategoria('Todas'); }}>
                Limpiar filtros
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}