import React, { useState } from 'react';
import styles from './VerifikasiData.module.css';
import { Recipient } from '../types';

interface VerifikasiDataProps {
  recipients?: Recipient[];
  onUpdate?: (updatedRec: Recipient) => void;
}

export default function VerifikasiData({ recipients = [], onUpdate }: VerifikasiDataProps) {
  const [search, setSearch] = useState('');

  // Filter only 'Pending' status, then apply search
  const pendingRecipients = recipients.filter(rec => rec.status === 'Pending');
  const filteredRecipients = pendingRecipients.filter(rec =>
    rec.nama.toLowerCase().includes(search.toLowerCase()) ||
    rec.nik.includes(search)
  );

  const [selectedRecipient, setSelectedRecipient] = useState<Recipient | null>(null);

  const handleVerifikasi = (rec: Recipient, newStatus: 'Terverifikasi' | 'Ditolak') => {
    if (onUpdate) {
      onUpdate({ ...rec, status: newStatus });
      setSelectedRecipient(null);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.tableContainer}>

        <div className={styles.filterHeader}>
          <div className={styles.searchBox}>
            <span className={styles.searchIcon}>search</span>
            <input
              type="text"
              placeholder="Cari nama atau NIK..."
              className={styles.searchInput}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.tableWrapper}>
          {filteredRecipients.length > 0 ? (
            <table className={styles.table}>
              <thead>
                <tr className={styles.thRow}>
                  <th className={styles.th}>No</th>
                  <th className={styles.th}>Nama Lengkap</th>
                  <th className={styles.th}>NIK</th>
                  <th className={styles.th}>Kategori</th>
                  <th className={styles.th}>Kecamatan</th>
                  <th className={styles.th}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecipients.map((rec, index) => (
                  <tr key={index} className={styles.tr}>
                    <td className={styles.td}>{index + 1}</td>
                    <td className={`${styles.td} ${styles.recipientName}`}>{rec.nama}</td>
                    <td className={styles.td}>{rec.nik}</td>
                    <td className={styles.td}>{rec.kategori}</td>
                    <td className={styles.td}>{rec.kecamatan}</td>
                    <td className={styles.td}>
                      <button
                        className={styles.btnDetail}
                        onClick={() => setSelectedRecipient(rec)}
                      >
                        Tinjau Data
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className={styles.emptyState}>
              <span className={styles.emptyIcon}>verified_user</span>
              <p>Tidak ada data yang perlu diverifikasi saat ini.</p>
            </div>
          )}
        </div>
      </div>

      {/* SUPER ADMIN REVIEW MODAL */}
      {selectedRecipient && (
        <div className={styles.modalOverlay} onClick={() => setSelectedRecipient(null)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>Tinjau Dokumen & Data</h2>
              <button className={styles.modalCloseBtn} onClick={() => setSelectedRecipient(null)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.detailGrid}>
                <div className={styles.detailGroup}>
                  <label>Nama Lengkap</label>
                  <p>{selectedRecipient.nama}</p>
                </div>
                <div className={styles.detailGroup}>
                  <label>NIK</label>
                  <p>{selectedRecipient.nik}</p>
                </div>
                <div className={styles.detailGroup}>
                  <label>Kategori</label>
                  <p>{selectedRecipient.kategori}</p>
                </div>
                <div className={styles.detailGroup}>
                  <label>Kecamatan</label>
                  <p>{selectedRecipient.kecamatan}</p>
                </div>
                <div className={styles.detailGroup}>
                  <label>Nomor Rekening</label>
                  <p>{selectedRecipient.noRekening || '-'}</p>
                </div>
                <div className={styles.detailGroup}>
                  <label>Bank Operasional</label>
                  <p>{selectedRecipient.bank}</p>
                </div>
                <div className={styles.detailGroup}>
                  <label>Masa Jabatan</label>
                  <p>{selectedRecipient.masaJabatanMulai || '-'}</p>
                </div>
                <div className={styles.detailGroup}>
                  <label>Masa Berakhir Jabatan</label>
                  <p>{selectedRecipient.masaJabatanSelesai || '-'}</p>
                </div>
              </div>

              <div className={styles.docSection}>
                <h3 className={styles.docTitle}>Dokumen Terlampir</h3>
                <div className={styles.docList}>
                  {selectedRecipient.dokumenUploaded ? (
                    Object.entries(selectedRecipient.dokumenUploaded).map(([key, isUploaded]) => isUploaded && (
                      <div key={key} className={styles.docItem}>
                        <span className="material-symbols-outlined text-emerald-600">description</span>
                        <span>{key.toUpperCase()}</span>
                        <button className={styles.viewDocBtn}>Lihat File</button>
                      </div>
                    ))
                  ) : (
                    <p className={styles.noDocText}>Tidak ada dokumen.</p>
                  )}
                </div>
              </div>
            </div>

            <div className={styles.modalFooter}>
              <button
                className={styles.btnReject}
                onClick={() => handleVerifikasi(selectedRecipient, 'Ditolak')}
              >
                <span className="material-symbols-outlined">cancel</span>
                Tolak Pengajuan
              </button>
              <button
                className={styles.btnApprove}
                onClick={() => handleVerifikasi(selectedRecipient, 'Terverifikasi')}
              >
                <span className="material-symbols-outlined">check_circle</span>
                Setujui & Verifikasi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
