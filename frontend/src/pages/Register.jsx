import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import toast from 'react-hot-toast';
import { BookOpen, Mail, Lock, User, ArrowRight } from 'lucide-react';

export default function Register() {
  const [form, setForm] = useState({ nombre: '', email: '', password: '', rol: 'lector' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      toast.error('La contraseña debe tener al menos 6 caracteres');
      return;
    }
    setLoading(true);
    try {
      const { data } = await API.post('/auth/register', form);
      login(data);
      toast.success(`¡Cuenta creada! Bienvenido, ${data.nombre}`);
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error al registrarse');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-deco register-deco">
        <div className="auth-deco-inner">
          <BookOpen size={64} strokeWidth={1} />
          <h1>Únete hoy</h1>
          <p>Crea tu cuenta y accede a cientos de libros de nuestra colección. El conocimiento te espera.</p>
          <div className="deco-dots">
            {[...Array(12)].map((_, i) => <span key={i} className="dot" style={{ animationDelay: `${i * 0.15}s` }} />)}
          </div>
        </div>
      </div>

      <div className="auth-form-side">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-icon"><User size={28} /></div>
            <h2>Crear cuenta</h2>
            <p>Completa el formulario para registrarte</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="field-group">
              <label>Nombre completo</label>
              <div className="input-wrap">
                <User size={16} className="input-icon" />
                <input
                  type="text"
                  placeholder="Tu nombre"
                  value={form.nombre}
                  onChange={e => setForm({ ...form, nombre: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="field-group">
              <label>Correo electrónico</label>
              <div className="input-wrap">
                <Mail size={16} className="input-icon" />
                <input
                  type="email"
                  placeholder="tu@correo.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="field-group">
              <label>Contraseña</label>
              <div className="input-wrap">
                <Lock size={16} className="input-icon" />
                <input
                  type="password"
                  placeholder="Mínimo 6 caracteres"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="field-group">
              <label>Tipo de cuenta</label>
              <div className="rol-selector">
                <button
                  type="button"
                  className={`rol-btn ${form.rol === 'lector' ? 'active' : ''}`}
                  onClick={() => setForm({ ...form, rol: 'lector' })}
                >
                  <BookOpen size={18} />
                  <span>Lector</span>
                  <small>Explora y solicita libros</small>
                </button>
                <button
                  type="button"
                  className={`rol-btn ${form.rol === 'bibliotecario' ? 'active' : ''}`}
                  onClick={() => setForm({ ...form, rol: 'bibliotecario' })}
                >
                  <User size={18} />
                  <span>Bibliotecario</span>
                  <small>Gestión completa</small>
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? <span className="spinner" /> : <>Crear cuenta <ArrowRight size={16} /></>}
            </button>
          </form>

          <p className="auth-switch">
            ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
          </p>
        </div>
      </div>
    </div>
  );
}