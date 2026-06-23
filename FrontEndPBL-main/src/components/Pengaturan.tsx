import React, { useState } from 'react';

export default function Pengaturan() {
  const [allowOverQuota, setAllowOverQuota] = useState(false);
  const [notifEmail, setNotifEmail] = useState(true);

  return (
    <div className="space-y-6 animate-fade-in" id="pengaturan-container">
      <div className="bg-white border border-[#c1c8c0] rounded-2xl overflow-hidden shadow-sm p-8">
        <h3 className="text-lg font-bold text-[#001408] border-b pb-4 mb-6 flex items-center gap-3">
          <span className="material-symbols-outlined text-[#007432]">settings</span>
          <span>Sistem Konfigurasi Portal</span>
        </h3>

        <div className="space-y-8">
          {/* Setting group 1 */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Validasi Parameter</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="flex items-start gap-4 p-4 border border-[#c1c8c0] rounded-xl hover:bg-gray-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowOverQuota}
                  onChange={(e) => setAllowOverQuota(e.target.checked)}
                  className="w-5 h-5 accent-[#007432] mt-0.5"
                />
                <div>
                  <span className="block font-bold text-sm text-gray-800">Bypass Kuota Pendaftaran Daerah</span>
                  <span className="block text-xs text-gray-500 mt-1">Izinkan pendaftaran melampaui kuota Kecamatan jika ada sisa dana darurat.</span>
                </div>
              </label>

              <label className="flex items-start gap-4 p-4 border border-[#c1c8c0] rounded-xl hover:bg-gray-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifEmail}
                  onChange={(e) => setNotifEmail(e.target.checked)}
                  className="w-5 h-5 accent-[#007432] mt-0.5"
                />
                <div>
                  <span className="block font-bold text-sm text-gray-800">Notifikasi Disposisi Otomatis</span>
                  <span className="block text-xs text-gray-500 mt-1">Kirim email evaluasi berkas otomatis ke Sekda setelah penyerahan draft.</span>
                </div>
              </label>
            </div>
          </div>

          {/* Setting group 2 */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Keamanan & Endpoint API</h4>
            <div className="bg-gray-50 p-6 rounded-xl border border-dashed border-gray-300 space-y-4">
              <div className="flex justify-between items-center text-sm">
                <div>
                  <span className="font-semibold text-gray-700 block">DJKP / Dukcapil Bridge</span>
                  <span className="text-xs text-gray-500 block">Sinkronisasi verifikasi validitas NIK otomatis</span>
                </div>
                <span className="text-green-600 font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">cloud_queue</span>
                  <span>TERHUBUNG</span>
                </span>
              </div>
              <div className="h-px bg-gray-200" />
              <div className="flex justify-between items-center text-sm">
                <div>
                  <span className="font-semibold text-gray-700 block">Bank Jateng Webservice Gateway</span>
                  <span className="text-xs text-gray-500 block">Validasi keaktifan rekening buku tabungan</span>
                </div>
                <span className="text-green-600 font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">cloud_queue</span>
                  <span>TERHUBUNG</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
