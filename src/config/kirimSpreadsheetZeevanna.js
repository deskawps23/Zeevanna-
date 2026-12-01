const ENDPOINT_ZEEVANNA = import.meta.env.VITE_ZEEVANNA_ENDPOINT || "";

async function kirimKeEndpoint(tipeForm, payload = {}) {
  if (!ENDPOINT_ZEEVANNA) {
    throw new Error("VITE_ZEEVANNA_ENDPOINT belum dikonfigurasi.");
  }

  const res = await fetch(ENDPOINT_ZEEVANNA, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ tipeForm, ...payload })
  });

  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(data.pesan || "Gagal mengirim data ke spreadsheet Zeevanna.");
  }

  return data;
}

export function kirimFormPelangganZeevanna(dataPelanggan) {
  return kirimKeEndpoint("FormPelanggan", dataPelanggan);
}

export function kirimFormTimMitraZeevanna(dataMitra) {
  return kirimKeEndpoint("FormTimMitra", dataMitra);
}
