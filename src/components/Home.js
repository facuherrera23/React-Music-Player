import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/Home.module.css';

const Home = () => {
  const teamMembers = [
    { name: 'Facundo Herrera', role: 'Frontend Developer' },
    { name: 'Ulises Flores', role: 'UI/UX Designer' },
    { name: 'Gonzalo Rocha', role: 'Backend Developer' },
  ];

  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>React Music Player</h1>
          <p className={styles.subtitle}>
            Disfruta de tu música favorita con nuestro reproductor moderno y elegante
          </p>
          <div className={styles.ctaButtons}>
            <Link to="/player" className={styles.primaryButton}>
              Comenzar a Escuchar
            </Link>
            <Link to="/form" className={styles.secondaryButton}>
              Registrarse
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.features}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Características Principales</h2>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🎵</div>
              <h3>Música Ilimitada</h3>
              <p>Accede a millones de canciones de diferentes géneros musicales</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🎧</div>
              <h3>Alta Calidad</h3>
              <p>Disfruta de audio en alta calidad con nuestro reproductor optimizado</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>📱</div>
              <h3>Totalmente Responsive</h3>
              <p>Funciona perfectamente en todos tus dispositivos y navegadores</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.team}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Nuestro Equipo</h2>
          <div className={styles.teamGrid}>
            {teamMembers.map((member, index) => (
              <div key={index} className={styles.teamCard}>
                <div className={styles.teamAvatar}>
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;