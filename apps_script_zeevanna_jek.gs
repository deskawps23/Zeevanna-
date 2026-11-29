const ZVN_SPREADSHEET_ID = '1CEMACd79hPIYmgAVay4AQHKmG0_ZFAN7-FknVn99Tu8';

function getZvnSpreadsheet_() {
  return SpreadsheetApp.openById(ZVN_SPREADSHEET_ID);
}

function setupZeevannaJekSheets() {
  const ss = getZvnSpreadsheet_();

  const driverHeaders = [
    'id_driver',
    'tanggal_daftar',
    'nama_lengkap',
    'no_wa',
    'kecamatan_zona_1',
    'alamat_domisili',
    'jenis_kendaraan',
    'plat_nomor',
    'dokumen_verifikasi',
    'status_mitra',
    'catatan_admin'
  ];

  const tripHeaders = [
    'id_trip',
    'tanggal_trip',
    'jam_trip',
    'id_driver',
    'nama_driver',
    'kecamatan_zona_1',
    'jarak_km',
    'tarif_dasar',
    'biaya_jarak',
    'total_tarif',
    'bagian_driver',
    'bagian_kas_admin',
    'metode_bayar',
    'status_rekap_20wib',
    'saldo_tunai_driver',
    'status_pencairan'
  ];

  const jekOrderHeaders = [
    'timestamp',
    'referensi',
    'layanan',
    'nama',
    'kontak',
    'koordJemput',
    'koordTujuan',
    'patokanJemput',
    'patokanTujuan',
    'jarak',
    'estimasiTarif',
    'catatan',
    'zona',
    'status',
    'raw_json'
  ];

  const layananOrderHeaders = [
    'timestamp',
    'referensi',
    'layanan',
    'tipeLayanan',
    'nama',
    'kontak',
    'kecamatan',
    'alamatDetail',
    'catatan',
    'zona',
    'status',
    'raw_json'
  ];

  ensureSheetWithHeaders_(ss, 'Mitra_Driver', driverHeaders);
  ensureSheetWithHeaders_(ss, 'Zeevanna_Jek_Trip', tripHeaders);
  ensureSheetWithHeaders_(ss, 'Zeevanna_Jek_Order', jekOrderHeaders);
  ensureSheetWithHeaders_(ss, 'Order_Layanan_Zeevanna', layananOrderHeaders);
}

function updateZeevannaJekPayoutColumns() {
  const ss = getZvnSpreadsheet_();
  const sh = ss.getSheetByName('Zeevanna_Jek_Trip');
  if (!sh) return;

  const extraHeaders = [
    'batas_tunai_driver',
    'status_kliring_harian',
    'nominal_transfer_non_tunai',
    'tanggal_kliring',
    'catatan_kliring'
  ];

  const lastCol = Math.max(sh.getLastColumn(), 1);
  const currentHeaders = sh.getRange(1, 1, 1, lastCol).getValues()[0];

  extraHeaders.forEach((h) => {
    if (currentHeaders.indexOf(h) === -1) {
      const nextCol = sh.getLastColumn() + 1;
      sh.getRange(1, nextCol).setValue(h);
    }
  });
}

function ensureSheetWithHeaders_(ss, name, headers) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
  }
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, headers.length).setValues([headers]);
    sh.setFrozenRows(1);
  }
  return sh;
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const action = String(data.action || '').trim();
    const referensi = String(data.referensi || '').trim();

    if (action === 'register_driver') {
      return jsonResponse_(handleDriverRegistration_(data));
    }

    if (referensi.indexOf('JEK-') === 0 || (data.koordJemput && data.koordTujuan)) {
      return jsonResponse_(handleJekOrder_(data, raw));
    }

    if (referensi.indexOf('PDG-') === 0 || data.tipeLayanan || data.layanan) {
      return jsonResponse_(handleLayananOrder_(data, raw));
    }

    return jsonResponse_({
      ok: false,
      message: 'Payload atau aksi tidak dikenali: ' + (action || referensi || 'kosong')
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      message: err && err.message ? err.message : String(err)
    });
  }
}

function handleJekOrder_(data, raw) {
  setupZeevannaJekSheets();
  const ss = getZvnSpreadsheet_();
  const sh = ss.getSheetByName('Zeevanna_Jek_Order');
  const tz = Session.getScriptTimeZone() || 'Asia/Jakarta';
  const timestamp = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm:ss');
  const status = String(data.status || 'active').trim().toLowerCase() === 'active' ? 'active' : String(data.status || 'active').trim();

  sh.appendRow([
    timestamp,
    String(data.referensi || '').trim(),
    String(data.layanan || '').trim(),
    String(data.nama || '').trim(),
    String(data.kontak || '').trim(),
    String(data.koordJemput || '').trim(),
    String(data.koordTujuan || '').trim(),
    String(data.patokanJemput || '-').trim(),
    String(data.patokanTujuan || '-').trim(),
    String(data.jarak || '').trim(),
    String(data.estimasiTarif || '').trim(),
    String(data.catatan || '').trim(),
    String(data.zona || 'Zeevanna Jek • Koordinat Pandeglang').trim(),
    status,
    raw
  ]);

  return {
    ok: true,
    sheet: 'Zeevanna_Jek_Order',
    referensi: String(data.referensi || '').trim(),
    status: status,
    message: 'Order Zeevanna Jek berhasil dicatat.'
  };
}

function handleLayananOrder_(data, raw) {
  setupZeevannaJekSheets();
  const ss = getZvnSpreadsheet_();
  const sh = ss.getSheetByName('Order_Layanan_Zeevanna');
  const tz = Session.getScriptTimeZone() || 'Asia/Jakarta';
  const timestamp = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm:ss');
  const status = String(data.status || 'active').trim().toLowerCase() === 'active' ? 'active' : String(data.status || 'active').trim();

  sh.appendRow([
    timestamp,
    String(data.referensi || '').trim(),
    String(data.layanan || '').trim(),
    String(data.tipeLayanan || '').trim(),
    String(data.nama || '').trim(),
    String(data.kontak || '').trim(),
    String(data.kecamatan || '').trim(),
    String(data.alamatDetail || '-').trim(),
    String(data.catatan || '').trim(),
    String(data.zona || 'Pilot Zona 1 (Kab. Pandeglang)').trim(),
    status,
    raw
  ]);

  return {
    ok: true,
    sheet: 'Order_Layanan_Zeevanna',
    referensi: String(data.referensi || '').trim(),
    status: status,
    message: 'Order layanan Zeevanna berhasil dicatat.'
  };
}

function handleDriverRegistration_(data) {
  setupZeevannaJekSheets();
  const ss = getZvnSpreadsheet_();
  const sh = ss.getSheetByName('Mitra_Driver');

  const lastRow = sh.getLastRow();
  const nextNum = Math.max(1, lastRow);
  const idDriver = 'DRV-ZVN-' + String(nextNum).padStart(3, '0');
  const tz = Session.getScriptTimeZone() || 'Asia/Jakarta';
  const tanggalDaftar = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm:ss');

  const nama = String(data.nama_lengkap || '').trim();
  const noWa = String(data.no_wa || '').trim();
  const kec = String(data.kecamatan_zona_1 || '').trim();
  const alamat = String(data.alamat_domisili || '').trim();
  const kendaraan = String(data.jenis_kendaraan || '').trim();
  const plat = String(data.plat_nomor || '').trim();
  const statusMitra = 'Menunggu Verifikasi';

  sh.appendRow([
    idDriver,
    tanggalDaftar,
    nama,
    noWa,
    kec,
    alamat,
    kendaraan,
    plat,
    'Pending',
    statusMitra,
    'Input via web form Zona 1 (rekap 20.00 WIB, batas tunai Rp100.000)'
  ]);

  return {
    ok: true,
    id_driver: idDriver,
    status_mitra: statusMitra,
    message: 'Pendaftaran mitra driver berhasil disimpan.'
  };
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
