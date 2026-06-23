import React, { useState } from 'react';
import styles from './ModulLogin.module.css';
import logoBoyolali from '../assets/LogoBoyolali.png';

interface ModulLoginProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (email: string) => void;
}

export default function ModulLogin({ isOpen, onClose, onLoginSuccess }: ModulLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const validKecamatan = [
    'ampel', 'andong', 'banyudono', 'boyolali', 'cepogo', 'gladagsari', 
    'juwangi', 'karanggede', 'kemusu', 'klego', 'mojosongo', 'musuk', 
    'ngemplak', 'nogosari', 'sambi', 'sawit', 'selo', 'simo', 
    'tamansari', 'teras', 'wonosegoro', 'wonosamudro'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Harap masukkan email dan password Anda.');
      return;
    }

    if (password !== '123456') {
      setError('Password salah.');
      return;
    }

    const emailParts = email.toLowerCase().split('@');
    if (emailParts.length !== 2 || emailParts[1] !== 'boyolali.go.id') {
      setError('Email harus menggunakan format @boyolali.go.id');
      return;
    }

    const kecName = emailParts[0];
    if (!validKecamatan.includes(kecName)) {
      setError('Akun kecamatan tidak terdaftar.');
      return;
    }

    setError('');
    onLoginSuccess(email);
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>

        {/* Tombol Close di pojok kanan atas modal jika diperlukan */}
        <button className={styles.closeBtn} onClick={onClose} aria-label="Tutup">
          <span className="material-symbols-outlined">close</span>
        </button>

        {/* Panel Kiri: Background Islami & Branding */}
        <div className={styles.leftPanel}>
          <div className={styles.brandHeader}>
            <img
              src={logoBoyolali}
              alt="Logo Kabupaten Boyolali"
              className={styles.brandLogo}
            />
            <div className={styles.brandText}>
              <p className={styles.brandTitle}>PEMKAB BOYOLALI</p>
              <p className={styles.brandSubtitle}>PEMERINTAH KABUPATEN BOYOLALI</p>
            </div>
          </div>

          <div className={styles.brandContent}>
            <h1 className={styles.mainTitle}>SISTEM PENDATAAN</h1>
            <p className={styles.highlightText}>GURU MENGAJI DAN PIMPINAN PONDOK</p>
          </div>
        </div>

        {/* Panel Kanan: Form Login */}
        <div className={styles.rightPanel}>
          <div className={styles.loginCard}>
            <div className={styles.formHeader}>
              <h2 className={styles.formTitle}>LOGIN</h2>
              <p className={styles.formSubtitle}>Silahkan masuk ke akun anda.</p>
            </div>

            <form className={styles.form} onSubmit={handleSubmit}>
              {error && <p className={styles.errorText}>{error}</p>}

              <div className={styles.fieldGroup}>
                <label htmlFor="login-email" className={styles.label}>Email</label>
                <div className={styles.inputWrapper}>
                  <input
                    type="email"
                    id="login-email"
                    className={styles.input}
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="login-password" className={styles.label}>Password</label>
                <div className={styles.inputWrapper}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="login-password"
                    className={styles.input}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className={styles.passwordToggle}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <span className="material-symbols-outlined">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              <button type="submit" className={styles.submitBtn}>
                LOGIN
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}