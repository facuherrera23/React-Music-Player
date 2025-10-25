import React, { useState, useEffect, useRef } from 'react';
import styles from '../styles/FreePlayer.module.css';

const FreePlayer = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [videos, setVideos] = useState([]);
  const [currentVideo, setCurrentVideo] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(50);
  const [progress, setProgress] = useState(0);
  const [playCount, setPlayCount] = useState(0);
  const [isRegistered, setIsRegistered] = useState(false);
  const playerRef = useRef(null);

  const API_KEY = 'AIzaSyAxf6jCIjpVfBJTc75w7QHbQoFsufAg6B8';

  useEffect(() => {
    // Verificar si el usuario está registrado
    const registered = localStorage.getItem('isRegistered') === 'true';
    setIsRegistered(registered);
    
    // Cargar contador de reproducciones
    const savedPlayCount = parseInt(localStorage.getItem('playCount') || '0');
    setPlayCount(savedPlayCount);
  }, []);

  const searchVideos = async (query) => {
    if (!query.trim()) return;

    try {
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=10&q=${encodeURIComponent(query + ' music')}&type=video&key=${API_KEY}`
      );
      const data = await response.json();
      
      if (data.items) {
        setVideos(data.items.map(item => ({
          id: item.id.videoId,
          title: item.snippet.title,
          thumbnail: item.snippet.thumbnails.default.url,
          channel: item.snippet.channelTitle
        })));
      }
    } catch (error) {
      console.error('Error searching videos:', error);
      alert('Error al buscar videos. Por favor intenta nuevamente.');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    searchVideos(searchQuery);
  };

  const playVideo = (video) => {
    if (!isRegistered && playCount >= 5) {
      alert('Límite de reproducciones alcanzado. Regístrate para reproducir más canciones.');
      return;
    }

    setCurrentVideo(video);
    setIsPlaying(true);
    
    if (!isRegistered) {
      const newPlayCount = playCount + 1;
      setPlayCount(newPlayCount);
      localStorage.setItem('playCount', newPlayCount.toString());
    }
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseInt(e.target.value);
    setVolume(newVolume);
  };

  const handleProgressChange = (e) => {
    const newProgress = parseInt(e.target.value);
    setProgress(newProgress);
  };

  const playNext = () => {
    if (videos.length === 0) return;
    
    const currentIndex = videos.findIndex(v => v.id === currentVideo?.id);
    const nextIndex = (currentIndex + 1) % videos.length;
    playVideo(videos[nextIndex]);
  };

  const playPrevious = () => {
    if (videos.length === 0) return;
    
    const currentIndex = videos.findIndex(v => v.id === currentVideo?.id);
    const prevIndex = (currentIndex - 1 + videos.length) % videos.length;
    playVideo(videos[prevIndex]);
  };

  return (
    <div className={styles.playerContainer}>
      <div className={styles.playerHeader}>
        <h1>Reproductor de Música</h1>
        <div className={styles.playCount}>
          {!isRegistered && (
            <span>Reproducciones restantes: {5 - playCount}/5</span>
          )}
          {isRegistered && (
            <span className={styles.premiumBadge}>🎵 Reproducción Ilimitada</span>
          )}
        </div>
      </div>

      {/* Búsqueda */}
      <div className={styles.searchSection}>
        <form onSubmit={handleSearch} className={styles.searchForm}>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar música por nombre o artista..."
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchButton}>
            🔍 Buscar
          </button>
        </form>
      </div>

      <div className={styles.playerLayout}>
        {/* Lista de reproducción */}
        <div className={styles.playlist}>
          <h3>Lista de Reproducción</h3>
          {videos.length === 0 ? (
            <p className={styles.emptyMessage}>
              Busca tu música favorita para comenzar
            </p>
          ) : (
            <div className={styles.videoList}>
              {videos.map((video, index) => (
                <div
                  key={video.id}
                  className={`${styles.videoItem} ${
                    currentVideo?.id === video.id ? styles.active : ''
                  }`}
                  onClick={() => playVideo(video)}
                >
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className={styles.thumbnail}
                  />
                  <div className={styles.videoInfo}>
                    <h4 className={styles.videoTitle}>
                      {video.title.length > 50 
                        ? video.title.substring(0, 50) + '...' 
                        : video.title}
                    </h4>
                    <p className={styles.channel}>{video.channel}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Reproductor principal */}
        <div className={styles.playerMain}>
          {currentVideo ? (
            <>
              <div className={styles.videoPlayer}>
                <iframe
                  ref={playerRef}
                  width="100%"
                  height="315"
                  src={`https://www.youtube.com/embed/${currentVideo.id}?autoplay=${isPlaying ? 1 : 0}&volume=${volume / 100}`}
                  title={currentVideo.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className={styles.youtubeFrame}
                ></iframe>
              </div>

              <div className={styles.playerControls}>
                <div className={styles.songInfo}>
                  <h3>{currentVideo.title}</h3>
                  <p>{currentVideo.channel}</p>
                </div>

                <div className={styles.controlButtons}>
                  <button onClick={playPrevious} className={styles.controlButton}>
                    ⏮
                  </button>
                  <button onClick={handlePlayPause} className={styles.playButton}>
                    {isPlaying ? '⏸' : '▶'}
                  </button>
                  <button onClick={playNext} className={styles.controlButton}>
                    ⏭
                  </button>
                </div>

                <div className={styles.progressSection}>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={progress}
                    onChange={handleProgressChange}
                    className={styles.progressBar}
                  />
                </div>

                <div className={styles.volumeSection}>
                  <span>🔊</span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={handleVolumeChange}
                    className={styles.volumeSlider}
                  />
                </div>
              </div>
            </>
          ) : (
            <div className={styles.placeholder}>
              <div className={styles.placeholderIcon}>🎵</div>
              <h3>Selecciona una canción para comenzar</h3>
              <p>Busca tu música favorita y haz clic en cualquier canción de la lista</p>
            </div>
          )}
        </div>
      </div>

      {!isRegistered && playCount >= 5 && (
        <div className={styles.limitWarning}>
          <h3>¡Límite de reproducciones alcanzado!</h3>
          <p>
            Has alcanzado el límite de 5 reproducciones. 
            <a href="/form" className={styles.registerLink}> Regístrate</a> para disfrutar de música ilimitada.
          </p>
        </div>
      )}
    </div>
  );
};

export default FreePlayer;