import React, { useState } from 'react';
import styles from './UserManagement.module.css';
import { UserAccount, ActivityLog } from '../types';
import { desaByKecamatan } from '../constants';

interface UserManagementProps {
  users: UserAccount[];
  logs?: ActivityLog[];
  onAddUser: (user: UserAccount) => void;
  onUpdateUser: (user: UserAccount) => void;
  onToggleStatus: (userId: string) => void;
  onResetPassword: (userId: string, newPass: string) => void;
}

export default function UserManagement({
  users = [],
  onAddUser,
  onUpdateUser,
  onToggleStatus,
  onResetPassword,
}: UserManagementProps) {
  const [search, setSearch] = useState('');

  // Modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);

  // Form states
  const [formData, setFormData] = useState<Partial<UserAccount>>({
    nama: '',
    email: '',
    role: 'Admin Kecamatan',
    wilayah: 'Ampel',
    status: 'Aktif',
  });
  const [tempPassword, setTempPassword] = useState('');
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [resetPassValue, setResetPassValue] = useState('');

  const kecamatanList = Object.keys(desaByKecamatan).sort();

  const handleOpenAddModal = () => {
    setFormData({
      nama: '',
      email: '',
      role: 'Admin Kecamatan',
      wilayah: 'Ampel',
      status: 'Aktif',
    });
    setTempPassword('123456');
    setShowAddModal(true);
  };

  const handleOpenEditModal = (user: UserAccount) => {
    setSelectedUserId(user.id);
    setFormData(user);
    setShowEditModal(true);
  };

  const handleOpenResetModal = (user: UserAccount) => {
    setSelectedUserId(user.id);
    setResetPassValue('');
    setShowResetModal(true);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama || !formData.email) return;

    const newUser: UserAccount = {
      id: Date.now().toString(),
      nama: formData.nama,
      email: formData.email.toLowerCase(),
      role: formData.role as any,
      wilayah: formData.role === 'Admin Kecamatan' ? formData.wilayah || 'Ampel' : 'Semua',
      status: 'Aktif',
      terakhirLogin: '-',
    };

    onAddUser(newUser);
    setShowAddModal(false);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUserId || !formData.nama || !formData.email) return;

    const updatedUser: UserAccount = {
      id: selectedUserId,
      nama: formData.nama,
      email: formData.email.toLowerCase(),
      role: formData.role as any,
      wilayah: formData.role === 'Admin Kecamatan' ? formData.wilayah || 'Ampel' : 'Semua',
      status: formData.status as any,
      terakhirLogin: formData.terakhirLogin || '-',
    };

    onUpdateUser(updatedUser);
    setShowEditModal(false);
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUserId || !resetPassValue) return;

    onResetPassword(selectedUserId, resetPassValue);
    setShowResetModal(false);
  };

  // Filter
  const filteredUsers = users.filter(u =>
    u.nama.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.wilayah.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div className={styles.cardTitleGroup}>
            <h3 className={styles.cardTitle}>Daftar Pengguna Sistem</h3>
            <p className={styles.cardDesc}>Kelola akun petugas, reset sandi, dan suspensi akses.</p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <div className={styles.searchBox}>
              <span className={styles.searchIcon}>search</span>
              <input
                type="text"
                placeholder="Cari pengguna..."
                className={styles.searchInput}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button className={styles.btnPrimary} onClick={handleOpenAddModal}>
              <span className="material-symbols-outlined">person_add</span>
              Tambah Pengguna
            </button>
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.th}>Nama Lengkap</th>
                <th className={styles.th}>Email / Username</th>
                <th className={styles.th}>Role / Akses</th>
                <th className={styles.th}>Wilayah Tugas</th>
                <th className={styles.th}>Status</th>
                <th className={styles.th}>Terakhir Login</th>
                <th className={styles.th} style={{ textAlign: 'center' }}>Tindakan</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((u) => (
                  <tr key={u.id} className={styles.tr}>
                    <td className={styles.td} style={{ fontWeight: 700, color: '#002C17' }}>{u.nama}</td>
                    <td className={styles.td} style={{ fontFamily: 'monospace' }}>{u.email}</td>
                    <td className={styles.td}>
                      <span style={{ fontWeight: 600 }}>{u.role}</span>
                    </td>
                    <td className={styles.td}>{u.wilayah}</td>
                    <td className={styles.td}>
                      <span className={u.status === 'Aktif' ? styles.badgeActive : styles.badgeSuspended}>
                        {u.status}
                      </span>
                    </td>
                    <td className={styles.td} style={{ color: '#64748b', fontSize: '13px' }}>{u.terakhirLogin}</td>
                    <td className={styles.td}>
                      <div className={styles.actionsCell}>
                        <button
                          className={styles.btnEdit}
                          onClick={() => handleOpenEditModal(u)}
                          title="Edit Akun"
                        >
                          <span className="material-symbols-outlined">edit</span>
                          Edit
                        </button>
                        <button
                          className={styles.btnReset}
                          onClick={() => handleOpenResetModal(u)}
                          title="Reset Password"
                        >
                          <span className="material-symbols-outlined">lock_reset</span>
                          Sandi
                        </button>
                        <button
                          className={u.status === 'Aktif' ? styles.btnSuspend : styles.btnActivate}
                          onClick={() => onToggleStatus(u.id)}
                          title={u.status === 'Aktif' ? 'Nonaktifkan Akun' : 'Aktifkan Akun'}
                        >
                          <span className="material-symbols-outlined">
                            {u.status === 'Aktif' ? 'block' : 'check_circle'}
                          </span>
                          {u.status === 'Aktif' ? 'Nonaktif' : 'Aktifkan'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className={styles.td} style={{ textAlign: 'center', padding: '32px', color: '#717972' }}>
                    Tidak ada akun pengguna yang ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL TAMBAH PENGGUNA */}
      {showAddModal && (
        <div className={styles.modalOverlay} onClick={() => setShowAddModal(false)}>
          <form className={styles.modalContent} onClick={(e) => e.stopPropagation()} onSubmit={handleAddSubmit}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>Tambah Pengguna Baru</h3>
              <button type="button" className={styles.modalCloseBtn} onClick={() => setShowAddModal(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.formGroup}>
                <label>Nama Lengkap</label>
                <input
                  type="text"
                  required
                  placeholder="Misal: Ahmad Wahyudi"
                  className={styles.formInput}
                  value={formData.nama || ''}
                  onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                />
              </div>
              <div className={styles.formGroup}>
                <label>Email / Username (@boyolali.go.id)</label>
                <input
                  type="email"
                  required
                  placeholder="Misal: cepogo@boyolali.go.id"
                  className={styles.formInput}
                  value={formData.email || ''}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className={styles.formGroup}>
                <label>Role</label>
                <select
                  className={styles.formInput}
                  value={formData.role || 'Admin Kecamatan'}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                >
                  <option value="Admin Kabupaten">Admin Kabupaten</option>
                  <option value="Admin Kecamatan">Admin Kecamatan</option>
                  <option value="Operator/Viewer">Operator / Viewer</option>
                </select>
              </div>

              {formData.role === 'Admin Kecamatan' && (
                <div className={styles.formGroup}>
                  <label>Plotting Wilayah Tugas (Kecamatan)</label>
                  <select
                    className={styles.formInput}
                    value={formData.wilayah || 'Ampel'}
                    onChange={(e) => setFormData({ ...formData, wilayah: e.target.value })}
                  >
                    {kecamatanList.map(k => (
                      <option key={k} value={k}>{k}</option>
                    ))}
                  </select>
                </div>
              )}

              <div className={styles.formGroup}>
                <label>Sandi Sementara</label>
                <input
                  type="text"
                  readOnly
                  className={styles.formInput}
                  style={{ backgroundColor: '#f1f5f9', fontWeight: 'bold' }}
                  value={tempPassword}
                />
              </div>
            </div>
            <div className={styles.modalFooter}>
              <button type="button" className={styles.btnCancel} onClick={() => setShowAddModal(false)}>
                Batal
              </button>
              <button type="submit" className={styles.btnPrimary}>
                Simpan Akun
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL EDIT PENGGUNA */}
      {showEditModal && (
        <div className={styles.modalOverlay} onClick={() => setShowEditModal(false)}>
          <form className={styles.modalContent} onClick={(e) => e.stopPropagation()} onSubmit={handleEditSubmit}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>Edit Pengguna</h3>
              <button type="button" className={styles.modalCloseBtn} onClick={() => setShowEditModal(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.formGroup}>
                <label>Nama Lengkap</label>
                <input
                  type="text"
                  required
                  className={styles.formInput}
                  value={formData.nama || ''}
                  onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                />
              </div>
              <div className={styles.formGroup}>
                <label>Email / Username</label>
                <input
                  type="email"
                  required
                  className={styles.formInput}
                  value={formData.email || ''}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className={styles.formGroup}>
                <label>Role</label>
                <select
                  className={styles.formInput}
                  value={formData.role || 'Admin Kecamatan'}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                >
                  <option value="Super Admin">Super Admin</option>
                  <option value="Admin Kabupaten">Admin Kabupaten</option>
                  <option value="Admin Kecamatan">Admin Kecamatan</option>
                  <option value="Operator/Viewer">Operator / Viewer</option>
                </select>
              </div>

              {formData.role === 'Admin Kecamatan' && (
                <div className={styles.formGroup}>
                  <label>Plotting Wilayah Tugas (Kecamatan)</label>
                  <select
                    className={styles.formInput}
                    value={formData.wilayah || 'Ampel'}
                    onChange={(e) => setFormData({ ...formData, wilayah: e.target.value })}
                  >
                    {kecamatanList.map(k => (
                      <option key={k} value={k}>{k}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
            <div className={styles.modalFooter}>
              <button type="button" className={styles.btnCancel} onClick={() => setShowEditModal(false)}>
                Batal
              </button>
              <button type="submit" className={styles.btnPrimary}>
                Simpan Perubahan
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL RESET PASSWORD */}
      {showResetModal && (
        <div className={styles.modalOverlay} onClick={() => setShowResetModal(false)}>
          <form className={styles.modalContent} onClick={(e) => e.stopPropagation()} onSubmit={handleResetSubmit}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>Reset Password Akun</h3>
              <button type="button" className={styles.modalCloseBtn} onClick={() => setShowResetModal(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className={styles.modalBody}>
              <p style={{ fontSize: '14px', color: '#475569', margin: 0 }}>
                Masukkan password baru untuk akun terpilih.
              </p>
              <div className={styles.formGroup}>
                <label>Password Baru</label>
                <input
                  type="text"
                  required
                  placeholder="Misal: SandiBaru123"
                  className={styles.formInput}
                  value={resetPassValue}
                  onChange={(e) => setResetPassValue(e.target.value)}
                />
              </div>
            </div>
            <div className={styles.modalFooter}>
              <button type="button" className={styles.btnCancel} onClick={() => setShowResetModal(false)}>
                Batal
              </button>
              <button type="submit" className={styles.btnPrimary}>
                Reset Password
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
