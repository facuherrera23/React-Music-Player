import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from '../hooks/useForm';
import styles from '../styles/MusicForm.module.css';

const MusicForm = () => {
  const navigate = useNavigate();

  const validateForm = (data) => {
    const errors = {};

    if (!data.name.trim()) {
      errors.name = 'El nombre es requerido';
    }

    if (!data.email) {
      errors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(data.email)) {
      errors.email = 'El email no es válido';
    }

    if (!data.genre) {
      errors.genre = 'Por favor selecciona un género musical';
    }

    if (!data.subscription) {
      errors.subscription = 'Por favor selecciona un tipo de suscripción';
    }

    if (!data.terms) {
      errors.terms = 'Debes aceptar los términos y condiciones';
    }

    return errors;
  };

  const { formData, errors, isSubmitting, handleChange, handleSubmit } = useForm(
    {
      name: '',
      email: '',
      genre: '',
      subscription: '',
      terms: false
    },
    validateForm
  );

  const onSubmit = (data) => {
    // Guardar datos en localStorage
    localStorage.setItem('userData', JSON.stringify(data));
    localStorage.setItem('isRegistered', 'true');
    
    // Mostrar mensaje de éxito
    alert('¡Registro completado! Ahora puedes disfrutar de reproducción ilimitada.');
    
    // Redirigir al reproductor
    navigate('/player');
  };

  return (
    <div className={styles.formContainer}>
      <div className={styles.formCard}>
        <h1 className={styles.formTitle}>Registro Musical</h1>
        <p className={styles.formSubtitle}>
          Completa el formulario para disfrutar de reproducción ilimitada
        </p>

        <form onSubmit={(e) => handleSubmit(e, onSubmit)} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="name" className={styles.label}>
              Nombre Completo *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`${styles.input} ${errors.name ? styles.error : ''}`}
              placeholder="Ingresa tu nombre completo"
            />
            {errors.name && <span className={styles.errorMessage}>{errors.name}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="email" className={styles.label}>
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`${styles.input} ${errors.email ? styles.error : ''}`}
              placeholder="tu@email.com"
            />
            {errors.email && <span className={styles.errorMessage}>{errors.email}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="genre" className={styles.label}>
              Género Musical Favorito *
            </label>
            <select
              id="genre"
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              className={`${styles.select} ${errors.genre ? styles.error : ''}`}
            >
              <option value="">Selecciona un género</option>
              <option value="pop">Pop</option>
              <option value="rock">Rock</option>
              <option value="jazz">Jazz</option>
              <option value="classical">Clásica</option>
              <option value="electronic">Electrónica</option>
              <option value="hiphop">Hip Hop</option>
              <option value="reggaeton">Reggaeton</option>
              <option value="latin">Latina</option>
            </select>
            {errors.genre && <span className={styles.errorMessage}>{errors.genre}</span>}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Tipo de Suscripción *</label>
            <div className={styles.radioGroup}>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="subscription"
                  value="free"
                  checked={formData.subscription === 'free'}
                  onChange={handleChange}
                  className={styles.radio}
                />
                <span className={styles.radioCustom}></span>
                Free (5 reproducciones máximas)
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="subscription"
                  value="premium"
                  checked={formData.subscription === 'premium'}
                  onChange={handleChange}
                  className={styles.radio}
                />
                <span className={styles.radioCustom}></span>
                Premium (Reproducción ilimitada)
              </label>
            </div>
            {errors.subscription && <span className={styles.errorMessage}>{errors.subscription}</span>}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="terms"
                checked={formData.terms}
                onChange={handleChange}
                className={styles.checkbox}
              />
              <span className={styles.checkboxCustom}></span>
              Acepto los términos y condiciones *
            </label>
            {errors.terms && <span className={styles.errorMessage}>{errors.terms}</span>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={styles.submitButton}
          >
            {isSubmitting ? 'Registrando...' : 'Completar Registro'}
          </button>
        </form>

        <div className={styles.note}>
          <p>
            <strong>Nota:</strong> Los usuarios no registrados solo pueden reproducir 5 temas.
            Completa este formulario para habilitar la reproducción ilimitada.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MusicForm;