import React, { useMemo, useState } from 'react';
import './App.css';

const WHATSAPP_ADMIN = import.meta.env.VITE_WA_ADMIN || '6285695272863';
const WHATSAPP_TAMPIL = '0856-9527-2863';
const GAS_ENDPOINT = import.meta.env.VITE_GAS_ENDPOINT || '';

const LAYANAN_LIST = [
  {
    id: 'setrika',
    nama: 'Jasa Setrika',
    status: 'Aktif • Pilot Zona 1',
    tipe: 'aktif',
    ket: 'Rapi, higienis & tepat waktu',
    chips: [
      'Setrika Pakaian Harian',
      'Paket Setrika Mingguan',
      'Lipat Rapi + Gantung',
      'Penjemputan Pagi (08.00–11.00)',
    ],
  },
  {
    id: 'cleaning',
    nama: 'Cleaning Service',
    status: 'Pratinjau',
    tipe: 'pratinjau',
    ket: 'Perawatan ruang & hunian',
    chips: [
      'Ruang Tamu & Kamar Tidur',
      'Dapur & Kamar Mandi',
      'Deep Clean Akhir Pekan',
    ],
  },
  {
    id: 'laundry',
    nama: 'Laundry',
    status: 'Pratinjau',
    tipe: 'pratinjau',
    ket: 'Cuci terkurasi & wangi premium',
    chips: [
      'Cuci Komplit Kiloan',
      'Bedcover & Selimut',
      'Layanan Ekspres',
    ],
  },
  {
    id: 'jek',
    nama: 'Zeevanna Jek',
    status: 'Pratinjau',
    tipe: 'pratinjau',
    ket: 'Tarif berbasis jarak',
    chips: [
      'Antar Kerja / Sekolah',
      'Kirim Paket & Dokumen',
      'Belanja Titip Area Pandeglang',
    ],
  },
];

const KECAMATAN_PANDEGLANG = [
  'Pandeglang',
  'Koroncong',
  'Karangtanjung',
  'Majasari',
  'Menes',
  'Angsana',
  'Cadasari',
  'Mandalawangi',
  'Labuan',
  'Saketi',
  'Banjar',
  'Wilayah Lain di Kab. Pandeglang',
];

const ROADMAP_STEPS = [
  { periode: 'Tahap Awal', entitas: 'PT Asas (Peleburan PT Pajero)' },
  { periode: 'Ekspansi Regional', entitas: 'ASAS, inc.' },
  { periode: 'Konsolidasi', entitas: 'ASAS Group' },
  { periode: 'Visi 2026–2041', entitas: 'ASAS Global World' },
];

const TATA_KELOLA = [
  { tier: 'Komisaris', peran: 'Komisaris Utama', nama: 'Alwan' },
  { tier: 'Komisaris', peran: 'Komisaris & Super Admin (deskawps)', nama: 'Deska Wiata Praja, S.' },
  { tier: 'Komisaris', peran: 'Komisaris Independen', nama: 'H. Ubad Subadri' },
  { tier: 'Direksi', peran: 'Presdir / CEO', nama: 'Deavy Mustaqim' },
  { tier: 'Direksi', peran: 'Direktur Keuangan (CFO)', nama: 'Agus Suryana' },
  { tier: 'Direksi', peran: 'Direktur Operasional', nama: 'H. Saudi' },
  { tier: 'Direksi', peran: 'Chief Facility Services Officer', nama: 'H. Anda' },
  { tier: 'Direksi', peran: 'Direktur HRD (CHRO)', nama: 'Odih Junaedi' },
];

function buatKodeReferensi() {
  const acak = Math.floor(1000 + Math.random() * 9000);
  return `ZV-PDG-${acak}`;
}

function normalisasiWa(nomor) {
  const bersih = nomor.replace(/[^\d]/g, '');
  if (!bersih) return '';
  if (bersih.startsWith('0')) return `62${bersih.slice(1)}`;
  if (bersih.startsWith('62')) return bersih;
  return `62${bersih}`;
}

export default function App() {
  const [tabAktif, setTabAktif] = useState('kebutuhan');
  const [layananId, setLayananId] = useState('setrika');
  const [nama, setNama] = useState('');
  const [kontak, setKontak] = useState('');
  const [kecamatan, setKecamatan] = useState('Pandeglang');
  const [alamatDetail, setAlamatDetail] = useState('');
  const [catatan, setCatatan] = useState('');
  const [galat, setGalat] = useState('');
  const [pratinjau, setPratinjau] = useState(null);
  const [sedangKirim, setSedangKirim] = useState(false);
  const [statusKirim, setStatusKirim] = useState('');
  const [menuTerbuka, setMenuTerbuka] = useState(false);
  const [minatVote, setMinatVote] = useState({
    cleaning: false,
    laundry: false,
    jek: false,
  });

  const layananAktif = useMemo(
    () => LAYANAN_LIST.find((l) => l.id === layananId) || LAYANAN_LIST[0],
    [layananId]
  );

  const tambahCatatanCepat = (teks) => {
    setCatatan((prev) => {
      if (prev.includes(teks)) return prev;
      return prev ? `${prev}, ${teks}` : teks;
    });
  };

  const handleBuatPratinjau = (e) => {
    e.preventDefault();
    setGalat('');
    setStatusKirim('');

    if (!nama.trim()) {
      setGalat('Mohon isi nama lengkap atau panggilan Anda.');
      return;
    }

    const waBersih = normalisasiWa(kontak);
    if (waBersih.length < 10) {
      setGalat('Mohon masukkan nomor WhatsApp / kontak aktif yang valid.');
      return;
    }

    setPratinjau({
      referensi: buatKodeReferensi(),
      layanan: layananAktif.nama,
      tipeLayanan: layananAktif.status,
      nama: nama.trim(),
      kontak: kontak.trim(),
      kontakWa: waBersih,
      kecamatan,
      alamatDetail: alamatDetail.trim() || '-',
      catatan: catatan.trim() || 'Sesuai standar operasional Zeevanna',
      zona: 'Pilot Zona 1 (Kab. Pandeglang)',
      status: 'active',
      waktu: new Date().toLocaleString('id-ID'),
    });
  };

  const handleKirimSistem = async () => {
    if (!pratinjau) return;
    setSedangKirim(true);
    setStatusKirim('');

    try {
      if (GAS_ENDPOINT) {
        await fetch(GAS_ENDPOINT, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(pratinjau),
        });
      }
      setStatusKirim(
        `Data kebutuhan (${pratinjau.referensi}) tercatat dengan status active. Silakan klik tombol WhatsApp di bawah untuk konfirmasi langsung.`
      );
    } catch {
      setStatusKirim(
        'Koneksi ke server tertunda. Anda tetap dapat mengirim pratinjau langsung melalui tombol WhatsApp di bawah.'
      );
    } finally {
      setSedangKirim(false);
    }
  };

  const tautanWhatsApp = useMemo(() => {
    if (!pratinjau) return '#';
    const pesan = [
      '*ZEEVANNA DIGITAL & SERVICE*',
      `Ref: ${pratinjau.referensi}`,
      `Zona: ${pratinjau.zona}`,
      `Layanan: ${pratinjau.layanan} (${pratinjau.tipeLayanan})`,
      `Nama: ${pratinjau.nama}`,
      `Kontak: ${pratinjau.kontak}`,
      `Kecamatan: Kec. ${pratinjau.kecamatan}, Kab. Pandeglang`,
      `Alamat/Patokan: ${pratinjau.alamatDetail}`,
      `Catatan: ${pratinjau.catatan}`,
    ].join('\n');
    return `https://wa.me/${WHATSAPP_ADMIN}?text=${encodeURIComponent(pesan)}`;
  }, [pratinjau]);

  const toggleMinat = (kunci) => {
    setMinatVote((prev) => ({ ...prev, [kunci]: !prev[kunci] }));
  };
  return (
    <div className="zv-shell">
      <header className="zv-header">
        <div className="zv-brand">
          <div className="zv-crest" aria-hidden="true">Z</div>
          <div>
            <div className="zv-brand-title">Zeevanna</div>
            <div className="zv-brand-sub">Digital & Service • Kab. Pandeglang, Banten</div>
          </div>
        </div>

        <button
          type="button"
          className="zv-menu-btn"
          aria-label="Informasi Ekosistem Zeevanna"
          onClick={() => setMenuTerbuka(true)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </svg>
        </button>
      </header>

      <nav className="zv-tabs" aria-label="Navigasi Utama">
        <button
          type="button"
          className={`zv-tab ${tabAktif === 'kebutuhan' ? 'active' : ''}`}
          onClick={() => setTabAktif('kebutuhan')}
        >
          Kebutuhan
        </button>
        <button
          type="button"
          className={`zv-tab ${tabAktif === 'ruang-santai' ? 'active' : ''}`}
          onClick={() => setTabAktif('ruang-santai')}
        >
          Ruang Santai
        </button>
        <button
          type="button"
          className={`zv-tab ${tabAktif === 'tim-mitra' ? 'active' : ''}`}
          onClick={() => setTabAktif('tim-mitra')}
        >
          Tim & Mitra
        </button>
      </nav>

      <main className="zv-card">
        {tabAktif === 'kebutuhan' && (
          <form onSubmit={handleBuatPratinjau} noValidate>
            <div className="zv-card-top">
              <span className="zv-badge-pilot">
                <span className="zv-dot-live" />
                Pilot Zona 1 • Jasa Setrika
              </span>
              <span className="zv-badge-zone">Kab. Pandeglang</span>
            </div>

            <h1 className="zv-heading">Kebutuhan Layanan Pelanggan</h1>
            <p className="zv-lead">
              Layanan terkurasi dari Kabupaten Pandeglang. Peluncuran publik awal
              berfokus pada <strong>Jasa Setrika</strong> demi menjaga kerapian
              dan ketepatan operasional.
            </p>

            <div className="zv-section-label">
              <span>Pilih Layanan</span>
              <span className="zv-section-hint">Jasa Setrika aktif penuh</span>
            </div>

            <div className="zv-service-grid">
              {LAYANAN_LIST.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`zv-service-item ${layananId === item.id ? 'selected' : ''}`}
                  onClick={() => setLayananId(item.id)}
                >
                  <span className={`zv-service-tag ${item.tipe}`}>{item.status}</span>
                  <div className="zv-service-name">{item.nama}</div>
                  <div className="zv-service-desc">{item.ket}</div>
                </button>
              ))}
            </div>

            <div className="zv-divider" />

            {galat && <div className="zv-error">{galat}</div>}

            <div className="zv-field">
              <label className="zv-label" htmlFor="zv-nama">
                Nama Lengkap / Panggilan <span className="zv-req">*</span>
              </label>
              <input
                id="zv-nama"
                className="zv-input"
                type="text"
                placeholder="Contoh: Rina Sari"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
              />
            </div>

            <div className="zv-field">
              <label className="zv-label" htmlFor="zv-kontak">
                Nomor WhatsApp / Kontak <span className="zv-req">*</span>
              </label>
              <input
                id="zv-kontak"
                className="zv-input"
                type="tel"
                placeholder="Contoh: 0812xxxxxxxx"
                value={kontak}
                onChange={(e) => setKontak(e.target.value)}
              />
            </div>

            <div className="zv-field">
              <label className="zv-label" htmlFor="zv-kecamatan">
                Kecamatan (Kab. Pandeglang)
              </label>
              <select
                id="zv-kecamatan"
                className="zv-select"
                value={kecamatan}
                onChange={(e) => setKecamatan(e.target.value)}
              >
                {KECAMATAN_PANDEGLANG.map((kec) => (
                  <option key={kec} value={kec}>Kec. {kec}</option>
                ))}
              </select>
            </div>

            <div className="zv-field">
              <label className="zv-label" htmlFor="zv-alamat">
                Alamat / Patokan Lokasi
              </label>
              <input
                id="zv-alamat"
                className="zv-input"
                type="text"
                placeholder="Contoh: Jl. Raya Pandeglang, dekat Masjid..."
                value={alamatDetail}
                onChange={(e) => setAlamatDetail(e.target.value)}
              />
            </div>

            <div className="zv-field">
              <div className="zv-section-label">
                <span>Catatan Kebutuhan</span>
                <span className="zv-section-hint">Pilihan cepat:</span>
              </div>

              <div className="zv-chips">
                {layananAktif.chips.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    className="zv-chip"
                    onClick={() => tambahCatatanCepat(chip)}
                  >
                    + {chip}
                  </button>
                ))}
              </div>

              <textarea
                className="zv-textarea"
                placeholder="Tuliskan detail layanan, estimasi jumlah pakaian, jadwal penjemputan, atau catatan tambahan"
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
              />
            </div>

            <button type="submit" className="zv-cta">
              Perbarui Pratinjau Kebutuhan
            </button>

            {pratinjau && (
              <div className="zv-preview-box" role="status">
                <div className="zv-preview-head">
                  <div className="zv-preview-title">Pratinjau Kebutuhan</div>
                  <span className="zv-ref-code">{pratinjau.referensi}</span>
                </div>

                <div className="zv-preview-rows">
                  <div className="zv-preview-row">
                    <span>Layanan</span>
                    <strong>{pratinjau.layanan}</strong>
                  </div>
                  <div className="zv-preview-row">
                    <span>Pelanggan</span>
                    <strong>{pratinjau.nama} ({pratinjau.kontak})</strong>
                  </div>
                  <div className="zv-preview-row">
                    <span>Wilayah</span>
                    <strong>Kec. {pratinjau.kecamatan}, Pandeglang</strong>
                  </div>
                  <div className="zv-preview-row">
                    <span>Alamat</span>
                    <strong>{pratinjau.alamatDetail}</strong>
                  </div>
                  <div className="zv-preview-row">
                    <span>Catatan</span>
                    <strong>{pratinjau.catatan}</strong>
                  </div>
                </div>

                <div className="zv-preview-actions">
                  {statusKirim && <div className="zv-status-msg">{statusKirim}</div>}

                  <button
                    type="button"
                    className="zv-cta-secondary"
                    onClick={handleKirimSistem}
                    disabled={sedangKirim}
                  >
                    {sedangKirim
                      ? 'Menyimpan ke Sistem Zeevanna...'
                      : 'Simpan ke Sistem Layanan Zeevanna'}
                  </button>

                  <a
                    className="zv-cta-wa"
                    href={tautanWhatsApp}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Konfirmasi via WhatsApp ({WHATSAPP_TAMPIL})
                  </a>
                </div>
              </div>
            )}
          </form>
        )}
        {tabAktif === 'ruang-santai' && (
          <div>
            <div className="zv-card-top">
              <span className="zv-badge-pilot">Komunitas Pelanggan</span>
              <span className="zv-badge-zone">Zona 1 • Pandeglang</span>
            </div>

            <h1 className="zv-heading">Ruang Santai Zeevanna</h1>
            <p className="zv-lead">
              Pusat informasi pembaruan layanan Zeevanna serta aspirasi prioritas
              layanan lanjutan bagi pelanggan di Kabupaten Pandeglang.
            </p>

            <div className="zv-info-block">
              <h4>Standar Operasional Pilot Zona 1</h4>
              <p>
                Layanan perdana Jasa Setrika dijalankan secara bertahap di
                Kabupaten Pandeglang dengan validasi data wilayah administratif
                yang akurat (termasuk Kecamatan Koroncong, Menes, Angsana, dan
                sekitarnya).
              </p>
            </div>

            <div className="zv-info-block">
              <h4>Prioritas Layanan Lanjutan (Dukung Pratinjau)</h4>
              <p>
                Tandai layanan yang paling Anda nantikan agar tim operasional
                dapat memprioritaskan pembukaan tahap berikutnya:
              </p>

              <div className="zv-poll-row">
                <div>
                  <strong>Cleaning Service</strong>
                  <div className="zv-gov-role">Perawatan ruang & hunian</div>
                </div>
                <button
                  type="button"
                  className={`zv-poll-btn ${minatVote.cleaning ? 'voted' : ''}`}
                  onClick={() => toggleMinat('cleaning')}
                >
                  {minatVote.cleaning ? '✓ Diminati' : '+ Minat'}
                </button>
              </div>

              <div className="zv-poll-row">
                <div>
                  <strong>Laundry</strong>
                  <div className="zv-gov-role">Cuci terkurasi & wangi</div>
                </div>
                <button
                  type="button"
                  className={`zv-poll-btn ${minatVote.laundry ? 'voted' : ''}`}
                  onClick={() => toggleMinat('laundry')}
                >
                  {minatVote.laundry ? '✓ Diminati' : '+ Minat'}
                </button>
              </div>

              <div className="zv-poll-row">
                <div>
                  <strong>Zeevanna Jek</strong>
                  <div className="zv-gov-role">Mobilitas berbasis jarak</div>
                </div>
                <button
                  type="button"
                  className={`zv-poll-btn ${minatVote.jek ? 'voted' : ''}`}
                  onClick={() => toggleMinat('jek')}
                >
                  {minatVote.jek ? '✓ Diminati' : '+ Minat'}
                </button>
              </div>
            </div>
          </div>
        )}

        {tabAktif === 'tim-mitra' && (
          <div>
            <div className="zv-card-top">
              <span className="zv-badge-pilot">Tata Kelola Resmi</span>
              <span className="zv-badge-zone">Roadmap 2026–2041</span>
            </div>

            <h1 className="zv-heading">Tim, Tata Kelola & Mitra</h1>
            <p className="zv-lead">
              Dibangun dengan tata kelola korporasi yang akuntabel, pemisahan
              pembukuan operasional yang tegas, serta arah pertumbuhan terukur.
            </p>

            <div className="zv-section-label">
              <span>Roadmap Pertumbuhan 2026–2041</span>
            </div>

            <div className="zv-roadmap">
              {ROADMAP_STEPS.map((step) => (
                <div key={step.entitas} className="zv-roadmap-step">
                  <small>{step.periode}</small>
                  <strong>{step.entitas}</strong>
                </div>
              ))}
            </div>

            <div className="zv-section-label">
              <span>Dewan Komisaris & Jajaran Direksi</span>
            </div>

            <div className="zv-gov-grid">
              {TATA_KELOLA.map((org) => (
                <div key={org.nama} className="zv-gov-row">
                  <div>
                    <div className="zv-gov-role">{org.peran}</div>
                    <div className="zv-gov-name">{org.nama}</div>
                  </div>
                  <span className="zv-gov-tier">{org.tier}</span>
                </div>
              ))}
            </div>

            <div className="zv-divider" />

            <div className="zv-info-block">
              <h4>Kemitraan Zeevanna Jek</h4>
              <p>
                Menggunakan tarif berbasis jarak dan penyelesaian (settlement)
                harian demi menjaga keberlangsungan pendapatan mitra pengemudi.
              </p>
            </div>
          </div>
        )}
      </main>

      <footer className="zv-footer">
        <div className="zv-footer-main">
          Zeevanna digital & service ASAS, inc. - ASAS group global world
        </div>
        <div className="zv-footer-sub">Design & development by deskawps</div>
      </footer>

      {menuTerbuka && (
        <div className="zv-drawer-backdrop" onClick={() => setMenuTerbuka(false)}>
          <div className="zv-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="zv-card-top">
              <span className="zv-badge-pilot">Profil Proyek • deskawps</span>
              <button
                type="button"
                className="zv-chip"
                onClick={() => setMenuTerbuka(false)}
              >
                Tutup
              </button>
            </div>
            <h2 className="zv-heading">Zeevanna Digital & Service</h2>
            <p className="zv-lead">
              Beroperasi dari Kabupaten Pandeglang, Provinsi Banten. Mengusung
              akurasi data wilayah lokal, tata kelola terpisah dari ASAS Group,
              dan layanan bertahap mulai dari Jasa Setrika di Pilot Zona 1.
            </p>
            <div className="zv-info-block">
              <h4>Super Admin & Pengawasan</h4>
              <p>
                Deska Wiata Praja S, S.E. (Abah Deska) — Pengalaman penyusunan
                Satu Data Indonesia Provinsi Banten (2018).
              </p>
            </div>
            <div className="zv-info-block">
              <h4>Layanan Resmi WhatsApp</h4>
              <p>{WHATSAPP_TAMPIL}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
