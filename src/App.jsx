import RuangSantaiPlayer from './RuangSantaiPlayer';
<<<<<<< HEAD
import { useState } from "react";
import { KATEGORI_PERAN, MODE_UTAMA } from "./config/strukturPeran";
import HeaderDanMenu from "./components/HeaderDanMenu";
import FormPelanggan from "./components/FormPelanggan";
import FormTimMitra from "./components/FormTimMitra";
import RuangSantaiPelanggan from "./components/RuangSantaiPelanggan";

export default function App() {
  const [mode, setMode] = useState(MODE_UTAMA.PELANGGAN);
  const [peran, setPeran] = useState(KATEGORI_PERAN.PELANGGAN);
  const [halamanPelanggan, setHalamanPelanggan] = useState("kebutuhan");
  const [pratinjauData, setPratinjauData] = useState(null);
  const [kunciForm, setKunciForm] = useState(0);

  function handlePilihTujuan({
    mode: modeBaru,
    peran: peranBaru,
    halamanPelanggan: halamanBaru = "kebutuhan",
  }) {
    setMode(modeBaru);
    setPeran(peranBaru);
    setHalamanPelanggan(halamanBaru);
    setPratinjauData(null);
    setKunciForm((k) => k + 1);
  }

  function handleGantiPeranTimMitra(peranBaru) {
    setPeran(peranBaru);
    setPratinjauData(null);
  }

  return (
    <div
      style={{
        backgroundColor: "var(--bg-tulang)",
        color: "var(--teks-utama)",
      }}
      className="min-h-screen px-3.5 py-4 sm:px-6 sm:py-6"
    >
      <div className="max-w-xl mx-auto space-y-4">
        <HeaderDanMenu
          mode={mode}
          peran={peran}
          halamanPelanggan={halamanPelanggan}
          onPilihTujuan={handlePilihTujuan}
          roleMap={typeof roleMap !== "undefined" ? roleMap : {}}
          superAdminEmails={typeof superAdminEmails !== "undefined" ? superAdminEmails : []}
        />

        <div
          style={{
            backgroundColor: "var(--permukaan-kartu)",
            borderColor: "var(--garis-halus)",
          }}
          className="rounded-2xl border p-2 grid grid-cols-3 gap-1.5"
        >
          <button
            type="button"
            onClick={() =>
              handlePilihTujuan({
                mode: MODE_UTAMA.PELANGGAN,
                peran: KATEGORI_PERAN.PELANGGAN,
                halamanPelanggan: "kebutuhan",
              })
            }
            style={{
              backgroundColor:
                mode === MODE_UTAMA.PELANGGAN &&
                halamanPelanggan === "kebutuhan"
                  ? "var(--burgundy-utama)"
                  : "transparent",
              color:
                mode === MODE_UTAMA.PELANGGAN &&
                halamanPelanggan === "kebutuhan"
                  ? "var(--permukaan-kartu)"
                  : "var(--teks-utama)",
            }}
            className="min-h-[44px] px-2.5 py-2 rounded-xl text-xs font-medium transition-colors duration-150 truncate"
          >
            Kebutuhan
          </button>

          <button
            type="button"
            onClick={() =>
              handlePilihTujuan({
                mode: MODE_UTAMA.PELANGGAN,
                peran: KATEGORI_PERAN.PELANGGAN,
                halamanPelanggan: "ruang_santai",
              })
            }
            style={{
              backgroundColor:
                mode === MODE_UTAMA.PELANGGAN &&
                halamanPelanggan === "ruang_santai"
                  ? "var(--ungu-aksen)"
                  : "transparent",
              color:
                mode === MODE_UTAMA.PELANGGAN &&
                halamanPelanggan === "ruang_santai"
                  ? "var(--permukaan-kartu)"
                  : "var(--teks-utama)",
            }}
            className="min-h-[44px] px-2.5 py-2 rounded-xl text-xs font-medium transition-colors duration-150 truncate"
          >
            Ruang Santai
          </button>

          <button
            type="button"
            onClick={() =>
              handlePilihTujuan({
                mode: MODE_UTAMA.TIM_MITRA,
                peran:
                  peran === KATEGORI_PERAN.MITRA
                    ? KATEGORI_PERAN.MITRA
                    : KATEGORI_PERAN.STAF_TIM,
                halamanPelanggan: "kebutuhan",
              })
            }
            style={{
              backgroundColor:
                mode === MODE_UTAMA.TIM_MITRA
                  ? "var(--burgundy-utama)"
                  : "transparent",
              color:
                mode === MODE_UTAMA.TIM_MITRA
                  ? "var(--permukaan-kartu)"
                  : "var(--teks-utama)",
            }}
            className="min-h-[44px] px-2.5 py-2 rounded-xl text-xs font-medium transition-colors duration-150 truncate"
          >
            Tim &amp; Mitra
          </button>
        </div>

        <main className="space-y-4">
          {mode === MODE_UTAMA.PELANGGAN ? (
            halamanPelanggan === "ruang_santai" ? (
              <RuangSantaiPelanggan
                onKembaliKeKebutuhan={() =>
                  handlePilihTujuan({
                    mode: MODE_UTAMA.PELANGGAN,
                    peran: KATEGORI_PERAN.PELANGGAN,
                    halamanPelanggan: "kebutuhan",
                  })
                }
              />
            ) : (
              <FormPelanggan
                key={`pel-${kunciForm}`}
                mode={mode}
                peran={peran}
                onBukaRuangSantai={() =>
                  handlePilihTujuan({
                    mode: MODE_UTAMA.PELANGGAN,
                    peran: KATEGORI_PERAN.PELANGGAN,
                    halamanPelanggan: "ruang_santai",
                  })
                }
                onHasilPratinjau={setPratinjauData}
              />
            )
          ) : (
            <FormTimMitra
              key={`tm-${kunciForm}`}
              mode={mode}
              peran={peran}
              onGantiPeran={handleGantiPeranTimMitra}
              onHasilPratinjau={setPratinjauData}
            />
          )}

          {pratinjauData && (
            <section
              style={{
                backgroundColor: "var(--permukaan-kartu)",
                borderColor: "var(--garis-halus)",
              }}
              className="rounded-2xl border p-4 space-y-2.5 animasi-masuk-lembut"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ color: "var(--teks-utama)" }}
                  className="text-xs font-semibold uppercase tracking-wider"
                >
                  Pratinjau Metadata Siap Integrasi
                </span>
                <button
                  type="button"
                  onClick={() => setPratinjauData(null)}
                  style={{
                    backgroundColor: "var(--bg-tulang)",
                    color: "var(--teks-redup)",
                    borderColor: "var(--garis-halus)",
                  }}
                  className="min-h-[36px] px-2.5 py-1 rounded-xl border text-[11px] font-medium transition-colors duration-150"
                >
                  Tutup
                </button>
              </div>

              <pre
                style={{
                  backgroundColor: "var(--bg-tulang)",
                  borderColor: "var(--garis-halus)",
                  color: "var(--teks-utama)",
                }}
                className="rounded-xl border p-3 text-xs overflow-x-auto leading-relaxed"
              >
                {JSON.stringify(pratinjauData, null, 2)}
              </pre>
            </section>
          )}
        </main>
      {playlist[currentIndex] && (
        <audio
          ref={audioRef}
          src={playlist[currentIndex].url}
          autoPlay
          onEnded={() => setCurrentIndex((prev) => (prev + 1) % playlist.length)}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      )}
      {tabAktif !== 'ruang-santai' && (
        <RuangSantaiPlayer
          isMini={true}
          playlist={playlist}
          setPlaylist={setPlaylist}
          currentIndex={currentIndex}
          setCurrentIndex={setCurrentIndex}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          embedUrl={embedUrl}
          setEmbedUrl={setEmbedUrl}
          mode={musicMode}
          setMode={setMusicMode}
          audioRef={audioRef}
          onOpenRuangSantai={() => setTabAktif('ruang-santai')}
        />
      )}


      <footer
        className="w-full py-6 px-4 mt-12 border-t text-center text-xs"
        style={{
          borderColor: "var(--garis-halus)",
          color: "var(--teks-utama)",
        }}
      >
        <p className="font-medium">
          Created, Design &amp; Development by <strong>deskawps</strong>
        </p>
        <p className="mt-1 tracking-wide opacity-80">
          Zeevanna Digital &amp; Service &mdash; ASAS, Inc. &mdash; ASAS Group Global World
        </p>
      </footer>
      </div>
=======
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
    id: 'jek',
    nama: 'Zeevanna Jek',
    status: 'Ojek Online',
    tipe: 'pratinjau',
    ket: 'Buka form rute & tarif jarak →',
    chips: [],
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
];

const JEK_MODES = [
  { id: 'ride', nama: 'Zeevanna Ride', ket: 'Ojek Penumpang', base: 8000, perKm: 2500 },
  { id: 'send', nama: 'Zeevanna Send', ket: 'Antar Paket', base: 9000, perKm: 2500 },
  { id: 'titip', nama: 'Zeevanna Titip', ket: 'Titip Belanja', base: 12000, perKm: 3000 },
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

function buatKodeReferensi(prefix = 'PDG') {
  const acak = Math.floor(1000 + Math.random() * 9000);
  return `ZV-${prefix}-${acak}`;
}

function normalisasiWa(nomor) {
  const bersih = nomor.replace(/[^\d]/g, '');
  if (!bersih) return '';
  if (bersih.startsWith('0')) return `62${bersih.slice(1)}`;
  if (bersih.startsWith('62')) return bersih;
  return `62${bersih}`;
}

function formatRupiah(angka) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(angka);
}

export default function App() {
  const [tabAktif, setTabAktif] = useState('kebutuhan');

  const [playlist, setPlaylist] = React.useState([]);
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [embedUrl, setEmbedUrl] = React.useState('');
  const [musicMode, setMusicMode] = React.useState('lokal');
  const audioRef = React.useRef(null);
  const [layananId, setLayananId] = useState('setrika');
  const [nama, setNama] = useState('');
  const [kontak, setKontak] = useState('');
  const [kecamatan, setKecamatan] = useState('Pandeglang');
    const [titikKoordinat, setTitikKoordinat] = useState('-6.3085, 106.1066');
const [alamatDetail, setAlamatDetail] = useState('');
  const [catatan, setCatatan] = useState('');
  const [galat, setGalat] = useState('');
  const [pratinjau, setPratinjau] = useState(null);

  // State khusus Zeevanna Jek (Ojek Online)
  const [jekModeId, setJekModeId] = useState('ride');
  const [jekNama, setJekNama] = useState('');
  const [jekKontak, setJekKontak] = useState('');
  const [jekKecJemput, setJekKecJemput] = useState('Pandeglang');
  const [jekTitikJemput, setJekTitikJemput] = useState('');
  const [jekKecTujuan, setJekKecTujuan] = useState('Koroncong');
  const [jekTitikTujuan, setJekTitikTujuan] = useState('');
  const [jekJarak, setJekJarak] = useState(3);
  const [jekCatatan, setJekCatatan] = useState('');
  const [jekGalat, setJekGalat] = useState('');
  const [jekPratinjau, setJekPratinjau] = useState(null);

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

  const jekModeAktif = useMemo(
    () => JEK_MODES.find((m) => m.id === jekModeId) || JEK_MODES[0],
    [jekModeId]
  );

  const estimasiTarifJek = useMemo(() => {
    const ekstraKm = Math.max(0, Number(jekJarak) - 2);
    return jekModeAktif.base + ekstraKm * jekModeAktif.perKm;
  }, [jekJarak, jekModeAktif]);

  const pilihLayananKartu = (id) => {
    if (id === 'jek') {
      setTabAktif('jek');
      return;
    }
    setLayananId(id);
  };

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
      referensi: buatKodeReferensi('PDG'),
      layanan: layananAktif.nama,
      tipeLayanan: layananAktif.status,
      nama: nama.trim(),
      kontak: kontak.trim(),
      kecamatan,
      alamatDetail: alamatDetail.trim() || '-',
      catatan: catatan.trim() || 'Sesuai standar operasional Zeevanna',
      zona: 'Pilot Zona 1 (Kab. Pandeglang)',
      status: 'active',
    });
  };

  const handleBuatPratinjauJek = (e) => {
    e.preventDefault();
    setJekGalat('');
    setStatusKirim('');
    if (!jekNama.trim()) {
      setJekGalat('Mohon isi nama penumpang / pemesan.');
      return;
    }
    if (normalisasiWa(jekKontak).length < 10) {
      setJekGalat('Mohon isi nomor WhatsApp aktif yang valid.');
      return;
    }
    if (!jekTitikJemput.trim() || !jekTitikTujuan.trim()) {
      setJekGalat('Mohon lengkapi alamat / patokan jemput dan tujuan.');
      return;
    }
    setJekPratinjau({
      referensi: buatKodeReferensi('JEK'),
      layanan: `Zeevanna Jek (${jekModeAktif.nama})`,
      nama: jekNama.trim(),
      kontak: jekKontak.trim(),
      kecamatan: `${jekKecJemput} → ${jekKecTujuan}`,
      alamatDetail: `Jemput: ${jekTitikJemput.trim()} | Tujuan: ${jekTitikTujuan.trim()}`,
      jarak: `${jekJarak} km`,
      estimasiTarif: formatRupiah(estimasiTarifJek),
      catatan: `${jekJarak} km | Est. ${formatRupiah(estimasiTarifJek)} | ${
        jekCatatan.trim() || 'Order Ojek Online Zeevanna'
      }`,
      zona: 'Zeevanna Jek • Kab. Pandeglang',
      status: 'active',
    });
  };

  const kirimKeGas = async (payload) => {
    if (!payload) return;
    setSedangKirim(true);
    setStatusKirim('');
    try {
      if (GAS_ENDPOINT) {
        await fetch(GAS_ENDPOINT, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      setStatusKirim(
        `Data (${payload.referensi}) tercatat dengan status active. Lanjutkan via tombol WhatsApp di bawah.`
      );
    } catch {
      setStatusKirim('Koneksi server tertunda. Gunakan tombol WhatsApp di bawah.');
    } finally {
      setSedangKirim(false);
    }
  };

  const tautanWhatsApp = useMemo(() => {
    if (!pratinjau) return '#';
    const pesan = [
      '*ZEEVANNA DIGITAL & SERVICE*',
      `Ref: ${pratinjau.referensi}`,
      `Layanan: ${pratinjau.layanan} (${pratinjau.tipeLayanan})`,
      `Nama: ${pratinjau.nama}`,
      `Kontak: ${pratinjau.kontak}`,
      `Kecamatan: Kec. ${pratinjau.kecamatan}, Kab. Pandeglang`,
      `Alamat: ${pratinjau.alamatDetail}`,
      `Catatan: ${pratinjau.catatan}`,
    ].join('\n');
    return `https://wa.me/${WHATSAPP_ADMIN}?text=${encodeURIComponent(pesan)}`;
  }, [pratinjau]);

  const tautanWaJek = useMemo(() => {
    if (!jekPratinjau) return '#';
    const pesan = [
      '*ORDER ZEEVANNA JEK (OJEK ONLINE)*',
      `Ref: ${jekPratinjau.referensi}`,
      `Mode: ${jekPratinjau.layanan}`,
      `Pemesan: ${jekPratinjau.nama} (${jekPratinjau.kontak})`,
      `Jemput: Kec. ${jekKecJemput} — ${jekTitikJemput}`,
      `Tujuan: Kec. ${jekKecTujuan} — ${jekTitikTujuan}`,
      `Estimasi Jarak: ${jekPratinjau.jarak}`,
      `Estimasi Tarif: ${jekPratinjau.estimasiTarif}`,
      `Catatan: ${jekCatatan.trim() || '-'}`,
    ].join('\n');
    return `https://wa.me/${WHATSAPP_ADMIN}?text=${encodeURIComponent(pesan)}`;
  }, [jekPratinjau, jekKecJemput, jekTitikJemput, jekKecTujuan, jekTitikTujuan, jekCatatan]);

  const tautanDaftarMitraJek = `https://wa.me/${WHATSAPP_ADMIN}?text=${encodeURIComponent(
    '*PENDAFTARAN MITRA DRIVER ZEEVANNA JEK*\nNama:\nNo. WA:\nKecamatan Domisili (Pandeglang):\nJenis & Tahun Motor:'
  )}`;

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
          className={`zv-tab ${tabAktif === 'jek' ? 'active' : ''}`}
          onClick={() => setTabAktif('jek')}
        >
          Zeevanna Jek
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
              berfokus pada <strong>Jasa Setrika</strong>, disertai pratinjau
              layanan lanjutan termasuk <strong>Zeevanna Jek</strong>.
            </p>

            <div className="zv-section-label">
              <span>Pilih Layanan</span>
              <span className="zv-section-hint">Ketuk Zeevanna Jek untuk rute ojek</span>
            </div>

            <div className="zv-service-grid">
              {LAYANAN_LIST.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`zv-service-item ${layananId === item.id ? 'selected' : ''}`}
                  onClick={() => pilihLayananKartu(item.id)}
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
                Titik Koordinat (Lat, Lng)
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
                    onClick={() => kirimKeGas(pratinjau)}
                    disabled={sedangKirim}
                  >
                    {sedangKirim ? 'Menyimpan...' : 'Simpan ke Sistem Layanan Zeevanna'}
                  </button>
                  <a className="zv-cta-wa" href={tautanWhatsApp} target="_blank" rel="noreferrer">
                    Konfirmasi via WhatsApp ({WHATSAPP_TAMPIL})
                  </a>
                </div>
              </div>
            )}
          </form>
        )}
        {tabAktif === 'jek' && (
          <form onSubmit={handleBuatPratinjauJek} noValidate>
            <div className="zv-card-top">
              <span className="zv-badge-pilot">Ojek Online • Pratinjau</span>
              <span className="zv-badge-zone">Tarif Berbasis Jarak</span>
            </div>

            <h1 className="zv-heading">Zeevanna Jek Pandeglang</h1>
            <p className="zv-lead">
              Layanan mobilitas ojek online, antar paket, dan titip belanja di
              Kabupaten Pandeglang dengan skema tarif transparan berbasis jarak
              serta settlement harian untuk mitra pengemudi.
            </p>

            <div className="zv-section-label">
              <span>Pilih Mode Zeevanna Jek</span>
            </div>

            <div className="zv-jek-modes">
              {JEK_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`zv-jek-mode ${jekModeId === m.id ? 'selected' : ''}`}
                  onClick={() => setJekModeId(m.id)}
                >
                  <strong>{m.nama.replace('Zeevanna ', '')}</strong>
                  <span>{m.ket}</span>
                </button>
              ))}
            </div>

            {jekGalat && <div className="zv-error">{jekGalat}</div>}

            <div className="zv-field">
              <label className="zv-label" htmlFor="zv-jek-nama">
                Nama Pemesan <span className="zv-req">*</span>
              </label>
              <input
                id="zv-jek-nama"
                className="zv-input"
                type="text"
                placeholder="Contoh: Rina Sari"
                value={jekNama}
                onChange={(e) => setJekNama(e.target.value)}
              />
            </div>

            <div className="zv-field">
              <label className="zv-label" htmlFor="zv-jek-wa">
                Nomor WhatsApp Aktif <span className="zv-req">*</span>
              </label>
              <input
                id="zv-jek-wa"
                className="zv-input"
                type="tel"
                placeholder="Contoh: 0812xxxxxxxx"
                value={jekKontak}
                onChange={(e) => setJekKontak(e.target.value)}
              />
            </div>

            <div className="zv-route-card">
              <div className="zv-route-point">
                <span className="zv-dot-pickup" />
                <span>Titik Penjemputan</span>
              </div>
              <div className="zv-field">
                <select
                  className="zv-select"
                  value={jekKecJemput}
                  onChange={(e) => setJekKecJemput(e.target.value)}
                >
                  {KECAMATAN_PANDEGLANG.map((kec) => (
                    <option key={kec} value={kec}>Jemput: Kec. {kec}</option>
                  ))}
                </select>
              </div>
              <input
                className="zv-input"
                type="text"
                placeholder="Patokan jemput (mis. Alun-Alun Pandeglang)"
                value={jekTitikJemput}
                onChange={(e) => setJekTitikJemput(e.target.value)}
              />

              <div className="zv-divider" />

              <div className="zv-route-point">
                <span className="zv-dot-drop" />
                <span>Titik Tujuan Antar</span>
              </div>
              <div className="zv-field">
                <select
                  className="zv-select"
                  value={jekKecTujuan}
                  onChange={(e) => setJekKecTujuan(e.target.value)}
                >
                  {KECAMATAN_PANDEGLANG.map((kec) => (
                    <option key={kec} value={kec}>Tujuan: Kec. {kec}</option>
                  ))}
                </select>
              </div>
              <input
                className="zv-input"
                type="text"
                placeholder="Titik koordinat (mis. -6.3085, 106.1066) atau patokan titik"
                value={jekTitikTujuan}
                onChange={(e) => setJekTitikTujuan(e.target.value)}
              />
            </div>

            <div className="zv-fare-box">
              <div className="zv-fare-top">
                <div>
                  <div className="zv-section-label" style={{ marginBottom: 2 }}>
                    <span>Estimasi Jarak: {jekJarak} km</span>
                  </div>
                  <div className="zv-fare-note">{jekModeAktif.nama} • Tarif Berbasis Jarak</div>
                </div>
                <div className="zv-fare-price">{formatRupiah(estimasiTarifJek)}</div>
              </div>
              <input
                className="zv-slider"
                type="range"
                min="1"
                max="30"
                step="1"
                value={jekJarak}
                onChange={(e) => setJekJarak(Number(e.target.value))}
              />
              <div className="zv-fare-note">
                Estimasi pratinjau; tarif akhir menyesuaikan jarak rute aktual.
              </div>
            </div>

            <div className="zv-field">
              <label className="zv-label" htmlFor="zv-jek-catatan">
                Catatan Tambahan (Opsional)
              </label>
              <input
                id="zv-jek-catatan"
                className="zv-input"
                type="text"
                placeholder="Mis. bawa helm ekstra / barang pecah belah"
                value={jekCatatan}
                onChange={(e) => setJekCatatan(e.target.value)}
              />
            </div>

            <button type="submit" className="zv-cta">
              Buat Pratinjau Order Zeevanna Jek
            </button>

            {jekPratinjau && (
              <div className="zv-preview-box" role="status">
                <div className="zv-preview-head">
                  <div className="zv-preview-title">Pratinjau Zeevanna Jek</div>
                  <span className="zv-ref-code">{jekPratinjau.referensi}</span>
                </div>
                <div className="zv-preview-rows">
                  <div className="zv-preview-row">
                    <span>Layanan</span>
                    <strong>{jekPratinjau.layanan}</strong>
                  </div>
                  <div className="zv-preview-row">
                    <span>Rute</span>
                    <strong>{jekPratinjau.kecamatan}</strong>
                  </div>
                  <div className="zv-preview-row">
                    <span>Jarak & Estimasi</span>
                    <strong>{jekPratinjau.jarak} • {jekPratinjau.estimasiTarif}</strong>
                  </div>
                </div>
                <div className="zv-preview-actions">
                  {statusKirim && <div className="zv-status-msg">{statusKirim}</div>}
                  <button
                    type="button"
                    className="zv-cta-secondary"
                    onClick={() => kirimKeGas(jekPratinjau)}
                    disabled={sedangKirim}
                  >
                    {sedangKirim ? 'Menyimpan...' : 'Simpan Order ke Sistem Zeevanna'}
                  </button>
                  <a className="zv-cta-wa" href={tautanWaJek} target="_blank" rel="noreferrer">
                    Pesan via WhatsApp ({WHATSAPP_TAMPIL})
                  </a>
                </div>
              </div>
            )}

            <div className="zv-divider" />

            <div className="zv-info-block">
              <h4>Gabung Mitra Pengemudi Zeevanna Jek</h4>
              <p style={{ marginBottom: 10 }}>
                Area Kabupaten Pandeglang • Skema penyelesaian (settlement) harian
                demi menjaga keberlangsungan pendapatan mitra.
              </p>
              <a
                className="zv-cta-secondary"
                style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}
                href={tautanDaftarMitraJek}
                target="_blank"
                rel="noreferrer"
              >
                Daftar Calon Mitra Driver via WhatsApp
              </a>
            </div>
          </form>
        )}

        {tabAktif === 'ruang-santai' && (
          <div>
            <div className="zv-card-top">
              <span className="zv-badge-pilot">Komunitas Pelanggan</span>
              <span className="zv-badge-zone">Zona 1 • Pandeglang</span>
            </div>

            <h1 className="zv-heading">Ruang Santai Zeevanna</h1>
            <RuangSantaiPlayer
              playlist={playlist}
              setPlaylist={setPlaylist}
              currentIndex={currentIndex}
              setCurrentIndex={setCurrentIndex}
              isPlaying={isPlaying}
              setIsPlaying={setIsPlaying}
              embedUrl={embedUrl}
              setEmbedUrl={setEmbedUrl}
              mode={musicMode}
              setMode={setMusicMode}
              audioRef={audioRef}
            />
            <p className="zv-lead">
              Pusat informasi pembaruan layanan Zeevanna serta aspirasi prioritas
              layanan lanjutan bagi pelanggan di Kabupaten Pandeglang.
            </p>

            <div className="zv-info-block">
              <h4>Standar Operasional Pilot Zona 1</h4>
              <p>
                Layanan perdana Jasa Setrika dijalankan secara bertahap di
                Kabupaten Pandeglang dengan validasi data wilayah administratif
                yang akurat (Zona 1: Pandeglang, Majasari, Karangtanjung, Cadasari, Koroncong, dan Kaduhejo; luar Zona 1 seperti Menes dicatat terpisah sesuai koordinat wilayah, mis. Menes -6.3749, 105.9254).
              </p>
            </div>

            <div className="zv-info-block">
              <h4>Prioritas Layanan Lanjutan (Dukung Pratinjau)</h4>
              <p>Tandai layanan yang paling Anda nantikan:</p>

              <div className="zv-poll-row">
                <div>
                  <strong>Zeevanna Jek</strong>
                  <div className="zv-gov-role">Ojek online berbasis jarak</div>
                </div>
                <button
                  type="button"
                  className={`zv-poll-btn ${minatVote.jek ? 'voted' : ''}`}
                  onClick={() => toggleMinat('jek')}
                >
                  {minatVote.jek ? '✓ Diminati' : '+ Minat'}
                </button>
              </div>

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
              dan layanan bertahap mulai dari Jasa Setrika & Zeevanna Jek.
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
>>>>>>> origin/main
    </div>
  );
}
