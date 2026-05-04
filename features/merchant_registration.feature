# language: id
@registration @smoke
Fitur: Pendaftaran Merchant DOKU
  Sebagai calon merchant
  Saya ingin mendaftarkan akun di DOKU
  Agar saya dapat menggunakan layanan payment gateway DOKU

  Latar Belakang:
    Diberikan saya membuka halaman utama DOKU Indonesia

  @happy-path
  Skenario: Merchant baru mendaftar dan diarahkan ke halaman input OTP
    Ketika saya mengklik tombol Daftar Sekarang
    Maka saya diarahkan ke halaman pendaftaran merchant
    Ketika saya mengisi form pendaftaran dengan data berikut:
      | field         | value                  |
      | namaLengkap   | Budi Santoso           |
      | namaUsaha     | Toko Budi Sejahtera    |
      | email         | <generated>            |
      | nomorPonsel   | 81234567890            |
      | password      | Passw0rd!Aman2026      |
    Dan saya menyelesaikan tantangan reCAPTCHA "Saya bukan robot"
    Dan saya mengklik tombol Buat Akun
    Maka saya diarahkan ke halaman input OTP
    Dan field input OTP siap untuk diisi
