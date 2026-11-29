import React, { useState } from 'react';

export default function RuangSantaiPlayer({
  playlist,
  setPlaylist,
  currentIndex,
  setCurrentIndex,
  isPlaying,
  setIsPlaying,
  embedUrl,
  setEmbedUrl,
  mode,
  setMode,
  audioRef,
  isMini = false,
  onOpenRuangSantai,
}) {
  const [linkInput, setLinkInput] = useState('');

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const newTracks = files.map((file) => ({
      name: file.name.replace(/\.[^/.]+$/, ''),
      url: URL.createObjectURL(file),
    }));

    setPlaylist((prev) => {
      const updated = [...prev, ...newTracks];
      if (prev.length === 0) {
        setCurrentIndex(0);
        setIsPlaying(true);
      }
      return updated;
    });
    setMode('lokal');
  };

  const handleEmbedSubmit = (e) => {
    e.preventDefault();
    const input = linkInput.trim();
    if (!input) return;

    if (input.includes('open.spotify.com')) {
      const converted = input.includes('/embed/')
        ? input
        : input.replace('open.spotify.com/', 'open.spotify.com/embed/');
      setEmbedUrl(converted);
      setMode('tautan');
    } else if (input.includes('youtube.com/watch?v=') || input.includes('youtu.be/')) {
      const videoId = input.includes('v=')
        ? input.split('v=')[1].split('&')[0]
        : input.split('youtu.be/')[1].split('?')[0];
      setEmbedUrl(`https://www.youtube.com/embed/${videoId}?autoplay=1`);
      setMode('tautan');
    }
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    if (playlist.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % playlist.length);
    setIsPlaying(true);
  };

  const currentTrack = playlist[currentIndex];

  // TAMPILAN MINI-PLAYER MELAYANG (Saat pengguna berada di tab lain)
  if (isMini) {
    if (mode === 'lokal' && !currentTrack) return null;
    if (mode === 'tautan' && !embedUrl) return null;

    return (
      <div
        style={{
          position: 'fixed',
          bottom: '14px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '92%',
          maxWidth: '440px',
          backgroundColor: '#4A1525',
          color: '#FAF7F5',
          borderRadius: '14px',
          padding: '10px 14px',
          boxShadow: '0 8px 20px rgba(74, 21, 37, 0.25)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          zIndex: 999,
        }}
      >
        <div
          onClick={onOpenRuangSantai}
          style={{
            flex: 1,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          <span style={{ opacity: 0.8, fontSize: '11px', display: 'block' }}>
            Ruang Santai Audio
          </span>
          <strong>
            {mode === 'lokal' ? currentTrack?.name : 'Streaming Spotify / YouTube'}
          </strong>
        </div>

        {mode === 'lokal' && currentTrack && (
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              type="button"
              onClick={togglePlay}
              style={{
                backgroundColor: '#F3E5EA',
                color: '#4A1525',
                border: 'none',
                borderRadius: '8px',
                padding: '6px 10px',
                fontSize: '12px',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              {isPlaying ? 'Jeda' : 'Putar'}
            </button>
            {playlist.length > 1 && (
              <button
                type="button"
                onClick={nextTrack}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.15)',
                  color: '#FFF',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '6px 8px',
                  fontSize: '12px',
                  cursor: 'pointer',
                }}
              >
                Lanjut
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  // TAMPILAN UTAMA DI DALAM TAB RUANG SANTAI
  return (
    <div
      style={{
        backgroundColor: 'var(--bg-tulang, #FAF7F5)',
        border: '1px solid var(--garis-halus, #E5DCE0)',
        borderRadius: '18px',
        padding: '16px',
        marginBottom: '16px',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '12px',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <span
            style={{
              fontSize: '11px',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              color: '#8C3B56',
              display: 'block',
            }}
          >
            Audio Lounge
          </span>
          <strong style={{ fontSize: '15px', color: '#4A1525' }}>
            Musik Pilihan Listener
          </strong>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            type="button"
            onClick={() => setMode('lokal')}
            style={{
              padding: '5px 11px',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: '500',
              border: '1px solid #4A1525',
              backgroundColor: mode === 'lokal' ? '#4A1525' : 'transparent',
              color: mode === 'lokal' ? '#FFF' : '#4A1525',
              cursor: 'pointer',
            }}
          >
            Dari Perangkat
          </button>
          <button
            type="button"
            onClick={() => setMode('tautan')}
            style={{
              padding: '5px 11px',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: '500',
              border: '1px solid #4A1525',
              backgroundColor: mode === 'tautan' ? '#4A1525' : 'transparent',
              color: mode === 'tautan' ? '#FFF' : '#4A1525',
              cursor: 'pointer',
            }}
          >
            Spotify / YouTube
          </button>
        </div>
      </div>

      {mode === 'lokal' && (
        <div>
          <label
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 14px',
              backgroundColor: '#F3E5EA',
              color: '#4A1525',
              borderRadius: '10px',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              marginBottom: '12px',
            }}
          >
            + Pilih File Musik (MP3/WAV)
            <input
              type="file"
              accept="audio/*"
              multiple
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
          </label>

          {currentTrack ? (
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5DCE0',
                borderRadius: '12px',
                padding: '12px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  marginBottom: playlist.length > 1 ? '10px' : '0',
                }}
              >
                <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '13px', color: '#2D1A20' }}>
                  <span style={{ color: '#8C3B56', fontWeight: '600' }}>Sedang diputar: </span>
                  {currentTrack.name}
                </div>
                <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                  <button
                    type="button"
                    onClick={togglePlay}
                    style={{
                      backgroundColor: '#4A1525',
                      color: '#FFF',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '6px 12px',
                      fontSize: '12px',
                      fontWeight: '600',
                      cursor: 'pointer',
                    }}
                  >
                    {isPlaying ? 'Jeda' : 'Putar'}
                  </button>
                  {playlist.length > 1 && (
                    <button
                      type="button"
                      onClick={nextTrack}
                      style={{
                        backgroundColor: '#E5DCE0',
                        color: '#4A1525',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '6px 10px',
                        fontSize: '12px',
                        fontWeight: '600',
                        cursor: 'pointer',
                      }}
                    >
                      Lanjut
                    </button>
                  )}
                </div>
              </div>

              {playlist.length > 1 && (
                <div style={{ borderTop: '1px solid #F0E8EC', paddingTop: '8px', maxHeight: '110px', overflowY: 'auto' }}>
                  {playlist.map((track, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        setCurrentIndex(idx);
                        setIsPlaying(true);
                      }}
                      style={{
                        fontSize: '12px',
                        padding: '5px 8px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        backgroundColor: idx === currentIndex ? '#F3E5EA' : 'transparent',
                        color: idx === currentIndex ? '#4A1525' : '#6E6568',
                        fontWeight: idx === currentIndex ? '600' : '400',
                      }}
                    >
                      {idx + 1}. {track.name}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <p style={{ fontSize: '13px', color: 'var(--teks-redup, #6E6568)', margin: 0, lineHeight: 1.5 }}>
              Putar lagu favorit dari penyimpanan HP atau laptop Anda sambil bersantai atau memesan layanan di Zeevanna.
            </p>
          )}
        </div>
      )}

      {mode === 'tautan' && (
        <div>
          <form onSubmit={handleEmbedSubmit} style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
            <input
              type="url"
              value={linkInput}
              onChange={(e) => setLinkInput(e.target.value)}
              placeholder="Tempel link lagu/playlist Spotify atau YouTube..."
              style={{
                flex: 1,
                padding: '8px 12px',
                borderRadius: '10px',
                border: '1px solid var(--garis-halus, #E5DCE0)',
                fontSize: '13px',
                backgroundColor: '#FFF',
              }}
            />
            <button
              type="submit"
              style={{
                backgroundColor: '#4A1525',
                color: '#FFF',
                border: 'nne',
                borderRadius: '10px',
                padding: '8px 14px',
                fontSize: '13px',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              Muat
            </button>
          </form>

          {embedUrl ? (
            <iframe
              src={embedUrl}
              width="100%"
              height="152"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              style={{ borderRadius: '12px' }}
              title="Pemutar Musik Eksternal Zeevanna"
            />
          ) : (
            <p style={{ fontSize: '12px', color: 'var(--teks-redup, #6E6568)', margin: 0 }}>
              Contoh: salin tautan lagu dari aplikasi Spotify atau YouTube lalu tempel di kolom atas.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
