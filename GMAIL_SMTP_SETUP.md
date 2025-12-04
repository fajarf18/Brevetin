# Konfigurasi Gmail SMTP untuk Laravel

## Langkah-langkah Setup Gmail SMTP:

### 1. Enable 2-Factor Authentication di Google Account
- Buka https://myaccount.google.com/security
- Aktifkan "2-Step Verification"

### 2. Generate App Password
- Setelah 2FA aktif, buka https://myaccount.google.com/apppasswords
- Pilih "Mail" dan "Other (Custom name)" 
- Nama: "Laravel BrevetIn"
- Klik "Generate"
- **SIMPAN** password 16 karakter yang muncul

### 3. Update file `.env`
Tambahkan/update baris berikut di file `.env`:

```env
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=email-anda@gmail.com
MAIL_PASSWORD=xxxx-xxxx-xxxx-xxxx  # App Password dari langkah 2
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=email-anda@gmail.com
MAIL_FROM_NAME="BrevetIn"
```

**PENTING:** 
- Ganti `email-anda@gmail.com` dengan email Gmail Anda
- Ganti password dengan App Password 16 karakter dari langkah 2
- **JANGAN** pakai password Gmail biasa, gunakan App Password!

### 4. Testing
Setelah konfigurasi, Anda bisa test dengan mendaftar akun baru.
OTP akan dikirim ke email yang didaftarkan.

## Troubleshooting

### Error: "Could not authenticate"
- Pastikan menggunakan App Password, bukan password Gmail
- Pastikan 2FA sudah aktif di akun Google

### Error: "Connection timeout"
- Pastikan port 587 tidak diblokir
- Coba gunakan port 465 dengan SSL encryption

### Email tidak masuk
- Cek folder Spam
- Tunggu beberapa menit (kadang ada delay)
- Pastikan email FROM sudah benar
