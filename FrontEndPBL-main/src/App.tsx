import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ModulLogin from './components/ModulLogin';
import Dashboard from './components/Dashboard';
import FormIdentitas from './components/FormIdentitas';
import FormRekening from './components/FormRekening';
import FormDokumen from './components/FormDokumen';
import HalamanSelesai from './components/HalamanSelesai';
import LihatData from './components/LihatData';
import ManajemenUser from './components/ManajemenUser'
import VerifikasiData from './components/VerifikasiData';
import { ViewType, FormData, UserSession, Recipient, UserAccount, ActivityLog } from './types';
import History from './components/History';
import KelolaData from './components/KelolaData';
import UserManagement from './components/UserManagement';
import Profil from './components/Profil';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Custom Toast Banner notification alerts
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // User auth state details
  const [userSession, setUserSession] = useState<UserSession>({
    isLoggedIn: false,
    nama: '',
    role: '',
    avatar: '',
  });

  // User accounts list for User Management
  const [users, setUsers] = useState<UserAccount[]>([
    { id: '1', nama: 'Admin Kabupaten Boyolali', email: 'boyolali@boyolali.go.id', role: 'Super Admin', wilayah: 'Semua', status: 'Aktif', terakhirLogin: new Date().toLocaleDateString('id-ID') + ' 19:48' },
    { id: '2', nama: 'Admin Kecamatan Ampel', email: 'ampel@boyolali.go.id', role: 'Admin Kecamatan', wilayah: 'Ampel', status: 'Aktif', terakhirLogin: new Date().toLocaleDateString('id-ID') + ' 18:30' },
    { id: '3', nama: 'Admin Kecamatan Cepogo', email: 'cepogo@boyolali.go.id', role: 'Admin Kecamatan', wilayah: 'Cepogo', status: 'Aktif', terakhirLogin: new Date().toLocaleDateString('id-ID') + ' 15:20' },
    { id: '4', nama: 'Viewer Kesra Boyolali', email: 'viewer.kesra@boyolali.go.id', role: 'Operator/Viewer', wilayah: 'Semua', status: 'Aktif', terakhirLogin: '22/06/2026 10:15' },
    { id: '5', nama: 'Admin Kecamatan Teras', email: 'teras@boyolali.go.id', role: 'Admin Kecamatan', wilayah: 'Teras', status: 'Nonaktif', terakhirLogin: '12/05/2026 09:40' }
  ]);

  // Activity logs audit trail
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([
    { id: 'l1', user: 'Admin Kec. Cepogo', aksi: 'Mengubah status Budi Santoso menjadi Terverifikasi', waktu: '23/06/2026 14:00', tipe: 'success' },
    { id: 'l2', user: 'Admin Kabupaten', aksi: 'Menolak berkas pendaftaran NIK 3309020505940005', waktu: '23/06/2026 11:47', tipe: 'error' },
    { id: 'l3', user: 'Admin Kec. Ampel', aksi: 'Membuat draft pendaftaran penerima baru: Ustadzah Aminah Wati', waktu: '23/06/2026 09:12', tipe: 'info' },
    { id: 'l4', user: 'Admin Kabupaten', aksi: 'Mengubah status akun teras@boyolali.go.id menjadi Nonaktif', waktu: '22/06/2026 16:30', tipe: 'warning' }
  ]);

  const addActivityLog = (user: string, actionText: string, type: 'success' | 'warning' | 'info' | 'error') => {
    const newLog: ActivityLog = {
      id: Date.now().toString(),
      user: user,
      aksi: actionText,
      waktu: new Date().toLocaleString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }),
      tipe: type,
    };
    setActivityLogs(prev => [newLog, ...prev]);
  };

  // Recipients list database state (lifted to App for real synchronization)
  const [recipients, setRecipients] = useState<Recipient[]>([
    { nama: 'Ahmad Fauzi', nik: '3309010101900001', kategori: 'Guru Mengaji', kecamatan: 'Boyolali', bank: 'Bank Jateng', status: 'Terverifikasi', desaKelurahan: 'Siswodipuran', tahun: '2025', noRekening: '1234567890', masaJabatanMulai: '2023', masaJabatanSelesai: '2026' },
    { nama: 'Siti Rahayu', nik: '3309010202910002', kategori: 'Pimpinan Pondok', kecamatan: 'Ampel', bank: 'Bank Jateng', status: 'Terverifikasi', desaKelurahan: 'Candi', tahun: '2025', noRekening: '2345678901', masaJabatanMulai: '2022', masaJabatanSelesai: '2025' },
    { nama: 'Budi Santoso', nik: '3309010303920003', kategori: 'Guru Mengaji', kecamatan: 'Cepogo', bank: 'BRI', status: 'Pending', desaKelurahan: 'Gedangan', tahun: '2024', noRekening: '3456789012', masaJabatanMulai: '2024', masaJabatanSelesai: '2026' },
    { nama: 'Dewi Lestari', nik: '3309010404930004', kategori: 'Guru Mengaji', kecamatan: 'Musuk', bank: 'Bank Jateng', status: 'Terverifikasi', desaKelurahan: 'Sruni', tahun: '2024', noRekening: '4567890123', masaJabatanMulai: '2023', masaJabatanSelesai: '2026' },
    { nama: 'Drs. KH. Marzuki', nik: '3311022005850001', kategori: 'Pimpinan Pondok', kecamatan: 'Banyudono', bank: 'Bank Jateng', status: 'Terverifikasi', desaKelurahan: 'Banyudono', tahun: '2025', noRekening: '5678901234', masaJabatanMulai: '2021', masaJabatanSelesai: '2025' },
    { nama: 'Ust. Ahmad Fauzan', nik: '3311011802900004', kategori: 'Guru Mengaji', kecamatan: 'Boyolali', bank: 'Bank Jateng', status: 'Terverifikasi', desaKelurahan: 'Siswodipuran', tahun: '2025', noRekening: '6789012345', masaJabatanMulai: '2023', masaJabatanSelesai: '2026' },
    { nama: 'KH. Mustofa Shodiq', nik: '3311032111760002', kategori: 'Pimpinan Pondok', kecamatan: 'Mojosongo', bank: 'BRI', status: 'Pending', desaKelurahan: 'Candi', tahun: '2025', noRekening: '7890123456', masaJabatanMulai: '2022', masaJabatanSelesai: '2025' },
    { nama: 'Ustadzah Aminah Wati', nik: '3311050512880003', kategori: 'Guru Mengaji', kecamatan: 'Ampel', bank: 'BNI', status: 'Pending', desaKelurahan: 'Candi', tahun: '2025', noRekening: '8901234567', masaJabatanMulai: '2024', masaJabatanSelesai: '2027' },
    { nama: 'Kiai Achmad Chamami', nik: '3311061909720005', kategori: 'Pimpinan Pondok', kecamatan: 'Cepogo', bank: 'Bank Jateng', status: 'Terverifikasi', desaKelurahan: 'Gedangan', tahun: '2024', noRekening: '9012345678', masaJabatanMulai: '2020', masaJabatanSelesai: '2025' },
    { nama: 'Ust. Muhyiddin', nik: '3311041004810001', kategori: 'Guru Mengaji', kecamatan: 'Teras', bank: 'Mandiri', status: 'Pending', desaKelurahan: 'Mojolegi', tahun: '2025', noRekening: '0123456789', masaJabatanMulai: '2023', masaJabatanSelesai: '2026' },
    { nama: 'KH. Bahrul Ulum', nik: '3311071207680002', kategori: 'Pimpinan Pondok', kecamatan: 'Musuk', bank: 'Bank Jateng', status: 'Terverifikasi', desaKelurahan: 'Sruni', tahun: '2024', noRekening: '1122334455', masaJabatanMulai: '2021', masaJabatanSelesai: '2025' },
    { nama: 'Ustadzah Nurul Huda', nik: '3311014506920008', kategori: 'Guru Mengaji', kecamatan: 'Boyolali', bank: 'BRI', status: 'Terverifikasi', desaKelurahan: 'Boyolali Kota', tahun: '2025', noRekening: '2233445566', masaJabatanMulai: '2024', masaJabatanSelesai: '2026' },
    { nama: 'Ust. Ridwan Kamiludin', nik: '3311022510840003', kategori: 'Guru Mengaji', kecamatan: 'Banyudono', bank: 'Bank Jateng', status: 'Pending', desaKelurahan: 'Banyudono', tahun: '2025', noRekening: '3344556677', masaJabatanMulai: '2023', masaJabatanSelesai: '2026' },
    { nama: 'H. Abdul Hakim', nik: '3311030911790001', kategori: 'Pimpinan Pondok', kecamatan: 'Mojosongo', bank: 'Mandiri', status: 'Pending', desaKelurahan: 'Mojosongo', tahun: '2025', noRekening: '4455667788', masaJabatanMulai: '2022', masaJabatanSelesai: '2025' },
    { nama: 'Khairul Rijal', nik: '3309020505940005', kategori: 'Pimpinan Pondok', kecamatan: 'Banyudono', bank: 'Mandiri', status: 'Ditolak', desaKelurahan: 'Banyudono', tahun: '2025', noRekening: '5566778899', masaJabatanMulai: '2023', masaJabatanSelesai: '2025' },
    { nama: 'Maryati Hartono', nik: '3309030606950006', kategori: 'Guru Mengaji', kecamatan: 'Mojosongo', bank: 'BRI', status: 'Ditolak', desaKelurahan: 'Mojosongo', tahun: '2025', noRekening: '6677889900', masaJabatanMulai: '2024', masaJabatanSelesai: '2027' },
  ]);

  // Main shared Form Fields
  const [formData, setFormData] = useState<FormData>({
    namaLengkap: '',
    nik: '',
    noKK: '',
    tempatLahir: '',
    tanggalLahir: '',
    jenisKelamin: '',
    kategoriPenerima: '',
    rt: '',
    rw: '',
    kecamatan: '',
    desaKelurahan: '',
    kodePos: '',
    namaPemilikRekening: '',
    noRekening: '',
    bank: '',
    masaJabatanMulai: '',
    masaJabatanSelesai: '',
    dokumenUploaded: {
      ktp: null,
      kk: null,
      suratPutusan: null,
      suratKeterangan: null,
      suratPimpinanPondok: null,
      suratGuruMengaji: null,
    },
  });

  // Helper: blank form state (reusable)
  const emptyFormData: FormData = {
    namaLengkap: '',
    nik: '',
    noKK: '',
    tempatLahir: '',
    tanggalLahir: '',
    jenisKelamin: '',
    kategoriPenerima: '',
    rt: '',
    rw: '',
    kecamatan: '',
    desaKelurahan: '',
    kodePos: '',
    namaPemilikRekening: '',
    noRekening: '',
    bank: '',
    masaJabatanMulai: '',
    masaJabatanSelesai: '',
    dokumenUploaded: {
      ktp: null,
      kk: null,
      suratPutusan: null,
      suratKeterangan: null,
      suratPimpinanPondok: null,
      suratGuruMengaji: null,
    },
  };

  // Drafts state
  const [drafts, setDrafts] = useState<{ id: string; timestamp: Date; data: FormData }[]>([]);
  const [currentDraftId, setCurrentDraftId] = useState<string | null>(null);

  // Last logout state
  const [lastLogoutTime, setLastLogoutTime] = useState<Date | null>(null);

  // Show a beautifully themed micro feedback toast
  const triggerToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Login handler
  const handleLoginSuccess = (email: string) => {
    const cleanEmail = email.toLowerCase();
    const kecName = cleanEmail.split('@')[0];

    // Capitalize first letter
    const formattedKecName = kecName.charAt(0).toUpperCase() + kecName.slice(1);

    let namaUser = `Admin Kec. ${formattedKecName}`;
    let roleUser = `Kecamatan ${formattedKecName}`;
    let avatarUser = kecName.substring(0, 2).toUpperCase();
    let kecamatanUser: string | undefined = formattedKecName;

    if (cleanEmail === 'boyolali@boyolali.go.id') {
      namaUser = 'Admin Kabupaten';
      roleUser = 'Super Admin';
      avatarUser = 'BY';
      kecamatanUser = undefined;
    }

    setUserSession({
      isLoggedIn: true,
      nama: namaUser,
      role: roleUser,
      avatar: avatarUser,
      email: cleanEmail,
      kecamatan: kecamatanUser,
    });
    setShowLoginModal(false);
    triggerToast(`Selamat Datang! Anda berhasil masuk sebagai ${namaUser}.`);
    setCurrentView('dashboard');
    setCurrentStep(1);
  };

  // Logout handler
  const handleLogout = () => {
    setLastLogoutTime(new Date());
    setCurrentDraftId(null);
    setUserSession({
      isLoggedIn: false,
      nama: '',
      role: '',
      avatar: '',
      email: '',
    });
    // Reset Form data
    setFormData(emptyFormData);
    setCurrentView('dashboard');
    setCurrentStep(1);
    triggerToast('Anda telah keluar dari aplikasi.');
  };

  // Update specified form fields
  const handleFormChange = (fields: Partial<FormData>) => {
    setFormData((prev) => ({
      ...prev,
      ...fields,
    }));
  };

  // Submit the multi-step form to append data to recipients state
  const handleFormSubmit = () => {
    const newRec: Recipient = {
      nama: formData.namaLengkap,
      nik: formData.nik,
      kategori: formData.kategoriPenerima,
      kecamatan: formData.kecamatan || 'Boyolali',
      bank: formData.bank || 'Bank Jateng',
      status: 'Pending',
      desaKelurahan: formData.desaKelurahan || 'Lainnya',
      tahun: '2026',
      noKK: formData.noKK,
      tempatLahir: formData.tempatLahir,
      tanggalLahir: formData.tanggalLahir,
      jenisKelamin: formData.jenisKelamin,
      rt: formData.rt,
      rw: formData.rw,
      kodePos: formData.kodePos,
      namaPemilikRekening: formData.namaPemilikRekening,
      noRekening: formData.noRekening,
      dokumenUploaded: formData.dokumenUploaded,
      masaJabatanMulai: formData.masaJabatanMulai,   // ← tambah ini
      masaJabatanSelesai: formData.masaJabatanSelesai, // ← tambah ini
      tanggalInput: new Date().toLocaleDateString('id-ID'),
    };
    setRecipients((prev) => [newRec, ...prev]);
    setCurrentStep(4);
    setCurrentDraftId(null);
    setFormData(emptyFormData);
    triggerToast('Data permohonan bantuan kesejahteraan berhasil disimpan dan diajukan!');
  };

  // Save Draft notification handler
  const handleSaveDraft = () => {
    if (currentDraftId) {
      setDrafts(prev => prev.map(draft =>
        draft.id === currentDraftId
          ? { ...draft, timestamp: new Date(), data: formData }
          : draft
      ));
      triggerToast('Draft Berhasil Diperbarui!');
    } else {
      const newId = Date.now().toString();
      const newDraft = {
        id: newId,
        timestamp: new Date(),
        data: formData,
      };
      setDrafts((prev) => [newDraft, ...prev]);
      setCurrentDraftId(newId);
      triggerToast('Draft Berhasil Disimpan!');
    }
  };

  return (
    <div id="app-root-container" className="min-h-screen bg-[#f7f9fb] flex">

      {/* MOBILE SIDEBAR OVERLAY */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-[45] lg:hidden transition-opacity duration-300 backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* LEFT NAVIGATION SIDEBAR */}
      <Sidebar
        currentView={currentView}
        onViewChange={(view) => {
          setCurrentView(view);
          if (view === 'input-data') {
            setCurrentStep(1);
          }
          setIsSidebarOpen(false);
        }}
        userSession={userSession}
        onLogout={handleLogout}
        onLoginClick={() => setShowLoginModal(true)}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* RIGHT CONTENT FRAME AREA */}
      <div className="flex-1 lg:ml-[280px] ml-0 flex flex-col min-h-screen transition-all duration-300">

        {/* HEADER TOP BAR */}
        <Header
          currentView={currentView}
          userSession={userSession}
          onLoginClick={() => setShowLoginModal(true)}
          onLogout={handleLogout}
          drafts={drafts}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          onLoadDraft={(draftData, draftId) => {
            setFormData(draftData);
            setCurrentDraftId(draftId);
            setCurrentView('input-data');
            setCurrentStep(1);
            triggerToast('Draft berhasil dimuat!');
          }}
        />

        {/* CONTROLLER SWITCH SCREEN VIEWS */}
        <main className="flex-grow p-4 md:p-10 max-w-7xl mx-auto w-full">

          {currentView === 'dashboard' && (
            <Dashboard
              userSession={userSession}
              recipients={recipients}
              onLoginClick={() => setShowLoginModal(true)}
              onNavigateToInput={() => {
                setCurrentView('input-data');
                setCurrentStep(1);
              }}
            />
          )}

          {currentView === 'input-data' && (
            <>
              {currentStep === 1 && (
                <FormIdentitas
                  data={formData}
                  onChange={handleFormChange}
                  onNext={() => setCurrentStep(2)}
                  adminKecamatan={userSession.kecamatan}
                  recipients={recipients}
                  onCancel={() => {
                    setCurrentView('dashboard');
                    setCurrentDraftId(null);
                    triggerToast('Batal mengisi formulir bantuan.');
                  }}
                />
              )}

              {currentStep === 2 && (
                <FormRekening
                  data={formData}
                  onChange={handleFormChange}
                  onBack={() => setCurrentStep(1)}
                  onNext={() => setCurrentStep(3)}
                  onSaveDraft={handleSaveDraft}
                />
              )}

              {currentStep === 3 && (
                <FormDokumen
                  data={formData}
                  onChange={handleFormChange}
                  onBack={() => setCurrentStep(2)}
                  onSubmit={handleFormSubmit}
                  onSaveDraft={handleSaveDraft}
                />
              )}

              {currentStep === 4 && (
                <HalamanSelesai
                  onReturnToDashboard={() => {
                    setCurrentView('dashboard');
                    setCurrentStep(1);
                    setFormData(emptyFormData); // ✅ gunakan emptyFormData
                  }}
                  onFillOtherData={() => {
                    setFormData(emptyFormData); // ✅ gunakan emptyFormData
                    setCurrentStep(1);
                  }}
                />
              )}
            </>
          )}

          {currentView === 'lihat-data' && (
            <LihatData
              recipients={recipients}
              userSession={userSession}
              onUpdate={(updatedRec: Recipient) => {
                setRecipients(prev => prev.map(r => r.nik === updatedRec.nik ? updatedRec : r));
                triggerToast('Data berhasil diperbarui!');
              }}
              onDelete={(niks: string[]) => {
                setRecipients(prev => prev.filter(r => !niks.includes(r.nik)));
                triggerToast(`${niks.length} data berhasil dihapus.`);
              }}
            />
          )}

          {currentView === 'verifikasi-data' && (
            <VerifikasiData
              recipients={recipients}
              onUpdate={(updatedRec: Recipient) => {
                setRecipients(prev => prev.map(r => r.nik === updatedRec.nik ? updatedRec : r));
                triggerToast(`Data ${updatedRec.nama} berhasil diverifikasi!`);
              }}
            />
          )}

          {currentView === 'manajemen-user' && (
            <ManajemenUser
              recipients={recipients}
              userSession={userSession}
              onUpdate={(updatedRec: Recipient) => {
                setRecipients(prev => prev.map(r => r.nik === updatedRec.nik ? updatedRec : r));
                triggerToast(`Data ${updatedRec.nama} berhasil diperbarui!`);
              }}
              onDelete={(niks: string[]) => {
                setRecipients(prev => prev.filter(r => !niks.includes(r.nik)));
                triggerToast(`${niks.length} data berhasil dihapus.`);
              }}
            />
          )}

          {currentView === 'kelola-data' && (
            <KelolaData
              recipients={recipients}
              userSession={userSession}
              onUpdate={(updatedRec: Recipient) => {
                setRecipients(prev => prev.map(r => r.nik === updatedRec.nik ? updatedRec : r));
                triggerToast('Data berhasil diperbarui!');
              }}
              onDelete={(niks: string[]) => {
                setRecipients(prev => prev.filter(r => !niks.includes(r.nik)));
                triggerToast(`${niks.length} data berhasil dihapus.`);
              }}
            />
          )}
          {currentView === 'user-management' && (
            <UserManagement
              users={users}
              logs={activityLogs}
              onAddUser={(newUser) => {
                setUsers(prev => [...prev, newUser]);
                addActivityLog(userSession.nama, `Menambahkan pengguna baru: ${newUser.email} (${newUser.nama})`, 'success');
                triggerToast(`User ${newUser.nama} berhasil ditambahkan!`);
              }}
              onUpdateUser={(updatedUser) => {
                setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
                addActivityLog(userSession.nama, `Memperbarui info pengguna: ${updatedUser.email}`, 'info');
                triggerToast(`User ${updatedUser.nama} berhasil diperbarui!`);
              }}
              onToggleStatus={(userId) => {
                setUsers(prev => prev.map(u => {
                  if (u.id === userId) {
                    const newStatus = u.status === 'Aktif' ? 'Nonaktif' : 'Aktif';
                    addActivityLog(userSession.nama, `Mengubah status akun ${u.email} menjadi ${newStatus}`, 'warning');
                    triggerToast(`Status akun ${u.nama} diubah menjadi ${newStatus}!`);
                    return { ...u, status: newStatus };
                  }
                  return u;
                }));
              }}
              onResetPassword={(userId, newPass) => {
                const targetUser = users.find(u => u.id === userId);
                if (targetUser) {
                  addActivityLog(userSession.nama, `Mereset password akun ${targetUser.email}`, 'warning');
                  triggerToast(`Password akun ${targetUser.nama} berhasil direset!`);
                }
              }}
            />
          )}
          {currentView === 'history' && (
            <History recipients={recipients} />
          )}
          {currentView === 'profil' && (
            <Profil
              userSession={userSession}
              onUpdateSession={(updatedSession) => {
                setUserSession(prev => ({ ...prev, ...updatedSession }));
                triggerToast('Profil berhasil diperbarui!');
              }}
              lastLogoutTime={lastLogoutTime}
            />
          )}
        </main>
      </div>

      {/* LOGIN MODAL */}
      <ModulLogin
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* FLOATING MICRO TOAST BANNERS */}
      {toastMessage && (
        <div
          id="toast-notification-popup"
          className="fixed bottom-8 right-8 bg-[#001408] border border-[#6BFF8F] text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 z-50 transition-all duration-300 transform translate-y-0 scale-100"
        >
          <span className="material-symbols-outlined text-[#6BFF8F] font-bold">info</span>
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

    </div>
  );
}