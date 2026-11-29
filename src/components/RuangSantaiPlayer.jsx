import React, { useState } from 'react';

export default function RuangSantaiPlayer({
  laguAktif,
  daftarLagu = [],
  indeksLagu = 0,
  sedangPutar = false,
  bisuMusik = false,
  onPilihLagu,
  onTogglePutar,
  onGantiLagu,
  onToggleBisu,
  playlist = [],
  setPlaylist,
  currentIndex = 0,
  setCurrentIndex,
  isPlaying = false,
  setIsPlaying,
  embedUrl = '',
  setEmbedUrl,
  mode = 'akustik',
  setMode,
  audioRef,
  isMini = false,
  onOpenRuangSantai,
}) {
  const [linkInput, setLinkInput] = useState('');

  const currentTrack = playlist[currentIndex];

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length || typeof setPlaylist !== 'function') return;

    const newTracks = files.map((file) => ({
      name: file.name.replace(/\.[^/.]+$/, ''),
      url: URL.createObjectURL(file),
    }));

    setPlaylist((prev) => {
      const updated = [...prev, ...newTracks];
      if (prev.length === 0 && typeof setCurrentIndex === 'function' && typeof setIsPlaying === 'function') {
        setCurrentIndex(0);
        setIsPlaying(true);
      }
      return updated;
    });
    if (typeof setMode === 'function') setMode('lokal');
  };

  const handleEmbedSubmit = (e) => {
    e.preventDefault();
    const input = linkInput.trim();
    if (!input || typeof setEmbedUrl !== 'function') return;

    if (input.includes('open.spotify.com')) {
      const converted = input.includes('/embed/')
        ? input
        : input.replace('open.spotify.com/', 'open.spotify.com/embed/');
      setEmbedUrl(converted);
      if (typeof setMode === 'function') setMode('tautan');
    } else if (input.includes('youtube.com/watch?v=') || input.includes('youtu.be/')) {
      const videoId = input.includes('v=')
        ? input.split('v=')[1].split('&')[0]
        : input.split('youtu.be/')[1].split('?')[0];
      setEmbedUrl(`https://www.youtube.com/embed/${videoId}?autoplay=1`);
      if (typeof setMode === 'function') setMode('tautan');
    }
  };

  const toggleLokalPlay = () => {
    if (!audioRef?.current || typeof setIsPlaying !== 'function') return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  const nextLokalTrack = () => {
    if (!playlist.length || typeof setCurrentIndex !== 'function' || typeof setIsPlaying !== 'function') return;
    setCurrentIndex((prev) => (prev + 1) % playlist.length);
    setIsPlaying(true);
  };

  if (isMini) {
    if (mode === 'lokal' && !currentTrack) return null;
    if (mode === 'tautan' && !embedUrl) return null;

    return (
      <div className="zv-music-card zv-music-mini" aria-label="Mini Pemutar Musik Ruang Santai">
        <div className="zv-music-top">
          <div onClick={onOpenRuangSantai} style={{ cursor: 'pointer', flex: 1 }}>
            <div className="zv-music-tag">Ruang Santai Audio</div>
            <div className="zv-music-title">
              {mode === 'lokal' ? currentTrack?.name : 'Streaming Spotify / YouTube'}
            </div>
          </div>
          {mode === 'lokal' && currentTrack && (
            <div className="zv-music-controls">
              <button type="button" className="zv-music-btn primary" onClick={toggleLokalPlay}>
                {isPlaying ? 'Jeda' : 'Putar'}
              </button>
              {playlist.length > 1 && (
                <button type="button" className="zv-music-btn" onClick={nextLokalTrack}>
                  Lanjut
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="zv-music-card" aria-label="Pemutar Musik Ruang Santai">
      <div className="zv-music-top">
        <div>
          <div className="zv-music-tag">Sambil Menunggu • Dengar Musik</div>
          <div className="zv-music-title">{laguAktif?.judul || 'Akustik Ruang Santai'}</div>
          <div className="zv-music-sub">{laguAktif?.nuansa || 'Santai • Zona 1 Pandeglang'}</div>
        </div>
        <span className={`zv-music-status ${sedangPutar ? 'playing' : ''}`}>
          {sedangPutar ? (bisuMusik ? 'Dibisukan' : 'Sedang Diputar') : 'Siap Diputar'}
        </span>
      </div>

      {daftarLagu.length > 0 && (
        <div className="zv-music-tracks">
          {daftarLagu.map((item, idx) => (
            <button
              key={item.id || idx}
              type="button"
              className={`zv-music-chip ${idx === indeksLagu ? 'active' : ''}`}
              onClick={() => onPilihLagu && onPilihLagu(idx)}
            >
              {item.judul}
            </button>
          ))}
        </div>
      )}

      <div className="zv-music-controls">
        <button type="button" className="zv-music-btn primary" onClick={onTogglePutar}>
          {sedangPutar ? 'Jeda Musik' : 'Putar Musik'}
        </button>
        <button type="button" className="zv-music-btn" onClick={() => onGantiLagu && onGantiLagu(1)}>
          Ganti Lagu
        </button>
        <button
          type="button"
          className={`zv-music-btn ${bisuMusik ? 'muted' : ''}`}
          onClick={onToggleBisu}
        >
          {bisuMusik ? 'Nyalakan Suara' : 'Bisukan'}
        </button>
      </div>

      {typeof setPlaylist === 'function' && (
        <div style={{ marginTop: 12 }}>
          <label className="zv-music-chip" style={{ display: 'inline-block', cursor: 'pointer' }}>
            + Pilih File Audio (MP3/WAV)
            <input type="file" accept="audio/*" multiple onChange={handleFileChange} style={{ display: 'none' }} />
          </label>
          {currentTrack && (
            <div style={{ marginTop: 8, fontSize: 12 }}>
              <span>File lokal: <strong>{currentTrack.name}</strong> </span>
              <button type="button" className="zv-music-btn" onClick={toggleLokalPlay}>
                {isPlaying ? 'Jeda File' : 'Putar File'}
              </button>
            </div>
          )}
        </div>
      )}

      {typeof setEmbedUrl === 'function' && (
        <div style={{ marginTop: 10 }}>
          <form onSubmit={handleEmbedSubmit} style={{ display: 'flex', gap: 8 }}>
            <input
              type="url"
              value={linkInput}
              onChange={(e) => setLinkInput(e.target.value)}
              placeholder="Tempel link Spotify atau YouTube..."
              style={{ flex: 1, padding: '6px 10px', borderRadius: 8, border: '1px solid var(--garis-halus, #ddd)' }}
            />
            <button type="submit" className="zv-music-btn primary">
              Muat
            </button>
          </form>
          {embedUrl && (
            <iframe
              src={embedUrl}
              width="100%"
              height="152"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              style={{ borderRadius: 12, marginTop: 8 }}
              title="Pemutar Musik Eksternal Zeevanna"
            />
          )}
        </div>
      )}
    </div>
  );
}
