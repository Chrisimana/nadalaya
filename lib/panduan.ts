/**
 * Isi Buku Panduan Pengguna Nadalaya untuk halaman /panduan.
 * Teks dengan **...** ditampilkan tebal. Gambar ada di public/panduan/ (data sensitif sudah disensor).
 */

export type ButirPanduan = { teks: string; sub?: string[] };

export type BlokPanduan =
  | { jenis: "paragraf"; teks: string }
  | { jenis: "catatan"; teks: string }
  | { jenis: "langkah"; butir: ButirPanduan[] }
  | { jenis: "daftar"; butir: ButirPanduan[] }
  | { jenis: "gambar"; berkas: string; nomor: string; keterangan: string; lebar: number; tinggi: number }
  | { jenis: "tabel"; nomor: string; judul: string; kepala: string[]; baris: string[][] };

export type SubbabPanduan = { id: string; nomor: string; judul: string; blok: BlokPanduan[] };
export type BabPanduan = { id: string; nomor: string; judul: string; pengantar: BlokPanduan[]; subbab: SubbabPanduan[] };

export const PANDUAN: BabPanduan[] = [
  {
    "id": "bab-1",
    "nomor": "1",
    "judul": "Pendahuluan",
    "pengantar": [],
    "subbab": [
      {
        "id": "bagian-1-1",
        "nomor": "1.1",
        "judul": "Tentang Nadalaya",
        "blok": [
          {
            "jenis": "paragraf",
            "teks": "Nadalaya adalah website latihan vokal solfeggio untuk membantu pengguna berlatih membaca notasi dan menyanyikan nada dengan tepat, misalnya untuk persiapan tes keterampilan musik. Pengguna mendengarkan nada acuan, merekam nyanyiannya, lalu Nadalaya menilai ketepatan nada dan menampilkan skor, grafik nada, serta daftar nada yang meleset."
          },
          {
            "jenis": "paragraf",
            "teks": "Analisis nada dilakukan langsung di browser memakai model CREPE dan metode DTW. Rekaman suara **tidak diunggah ke server**; yang disimpan hanya hasil analisisnya."
          },
          {
            "jenis": "paragraf",
            "teks": "Materi latihan terdiri atas tiga jenis, yaitu **Tangga Nada**, **Interval**, dan **Melodi**, dengan tiga tingkat kesulitan: Dasar, Menengah, dan Mahir."
          }
        ]
      },
      {
        "id": "bagian-1-2",
        "nomor": "1.2",
        "judul": "Kebutuhan Perangkat",
        "blok": [
          {
            "jenis": "daftar",
            "butir": [
              {
                "teks": "Laptop, komputer, atau ponsel Android dengan browser **Google Chrome**, **Microsoft Edge**, atau **Mozilla Firefox** versi terbaru."
              },
              {
                "teks": "**Mikrofon** (bawaan perangkat atau headset)."
              },
              {
                "teks": "**Headphone** atau earphone, agar suara acuan tidak ikut terekam."
              },
              {
                "teks": "Koneksi internet. Nadalaya harus dibuka melalui alamat yang diawali **https://**, yaitu https://nadalaya-app.netlify.app."
              },
              {
                "teks": "Ruangan yang tenang agar hasil analisis lebih akurat."
              }
            ]
          }
        ]
      },
      {
        "id": "bagian-1-3",
        "nomor": "1.3",
        "judul": "Paket dan Hak Akses",
        "blok": [
          {
            "jenis": "paragraf",
            "teks": "Setiap akun baru otomatis memakai paket **Gratis**. Perbedaan hak akses setiap paket dapat dilihat pada tabel berikut."
          },
          {
            "jenis": "tabel",
            "nomor": "1.1",
            "judul": "Perbandingan Paket Nadalaya",
            "kepala": [
              "Hak akses",
              "Gratis",
              "Uji Coba Premium",
              "Premium",
              "Paket Persiapan Tes"
            ],
            "baris": [
              [
                "Harga",
                "Rp0",
                "Rp0",
                "Rp39.000",
                "Rp99.000"
              ],
              [
                "Masa aktif",
                "Tanpa batas",
                "7 hari, sekali per akun",
                "30 hari",
                "90 hari"
              ],
              [
                "Kuota analisis harian",
                "3 kali",
                "Tanpa batas",
                "Tanpa batas",
                "Tanpa batas"
              ],
              [
                "Materi tangga nada dasar",
                "Ya",
                "Ya",
                "Ya",
                "Ya"
              ],
              [
                "Materi tangga nada lanjutan, interval, dan melodi",
                "Tidak",
                "Ya",
                "Ya",
                "Ya"
              ],
              [
                "Skor dan grafik nada tiap latihan",
                "Ya",
                "Ya",
                "Ya",
                "Ya"
              ],
              [
                "Riwayat latihan",
                "Tidak",
                "Ya",
                "Ya",
                "Ya"
              ],
              [
                "Grafik progres skor",
                "Tidak",
                "Ya",
                "Ya",
                "Ya"
              ]
            ]
          }
        ]
      },
      {
        "id": "bagian-1-4",
        "nomor": "1.4",
        "judul": "Glosarium",
        "blok": [
          {
            "jenis": "paragraf",
            "teks": "Penjelasan istilah musik dan istilah fitur Nadalaya tersedia di halaman **Glosarium** (https://nadalaya-app.netlify.app/glosarium). Halaman ini dapat dibuka tanpa masuk akun, melalui menu **Glosarium** di bagian atas atau tautan di bagian bawah halaman."
          },
          {
            "jenis": "langkah",
            "butir": [
              {
                "teks": "Ketik kata yang dicari pada kolom **Cari istilah**, misalnya \"interval\" atau \"kuota\". Daftar istilah langsung tersaring."
              },
              {
                "teks": "Atau klik salah satu huruf A-Z untuk melompat ke istilah yang diawali huruf tersebut. Huruf berwarna pudar berarti belum ada istilahnya."
              }
            ]
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-1-1.webp",
            "nomor": "1.1",
            "keterangan": "Halaman Glosarium",
            "lebar": 1440,
            "tinggi": 965
          }
        ]
      }
    ]
  },
  {
    "id": "bab-2",
    "nomor": "2",
    "judul": "Akun Pengguna",
    "pengantar": [],
    "subbab": [
      {
        "id": "bagian-2-1",
        "nomor": "2.1",
        "judul": "Mendaftarkan Akun",
        "blok": [
          {
            "jenis": "langkah",
            "butir": [
              {
                "teks": "Buka https://nadalaya-app.netlify.app, lalu pilih **Daftar** di bagian atas halaman."
              },
              {
                "teks": "Isi **Nama lengkap**, **Email**, dan **Kata sandi** (minimal 8 karakter)."
              },
              {
                "teks": "Tekan tombol **Daftar**."
              },
              {
                "teks": "Halaman **Verifikasi Email** akan tampil dan meminta Anda memeriksa email."
              }
            ]
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-2-1.webp",
            "nomor": "2.1",
            "keterangan": "Halaman Daftar Akun",
            "lebar": 640,
            "tinggi": 820
          },
          {
            "jenis": "catatan",
            "teks": "**Catatan:** satu email hanya dapat dipakai untuk satu akun. Jika email sudah terdaftar, sistem menampilkan pesan bahwa email sudah digunakan."
          }
        ]
      },
      {
        "id": "bagian-2-2",
        "nomor": "2.2",
        "judul": "Memverifikasi Email",
        "blok": [
          {
            "jenis": "langkah",
            "butir": [
              {
                "teks": "Buka kotak masuk email yang Anda daftarkan. Periksa juga folder Spam bila email tidak ditemukan."
              },
              {
                "teks": "Buka email dari Nadalaya, lalu klik tautan verifikasi di dalamnya."
              },
              {
                "teks": "Anda diarahkan ke halaman **Masuk** dengan pesan **\"Email berhasil diverifikasi\"**. Akun Anda sudah aktif."
              }
            ]
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-2-2.webp",
            "nomor": "2.2",
            "keterangan": "Halaman Verifikasi Email",
            "lebar": 640,
            "tinggi": 670
          },
          {
            "jenis": "paragraf",
            "teks": "Jika email tidak masuk, tekan **Kirim Ulang Email** pada halaman Verifikasi Email. Tombol ini dapat ditekan lagi setelah 60 detik."
          },
          {
            "jenis": "paragraf",
            "teks": "Jika muncul halaman **\"Tautan verifikasi tidak berlaku\"**, berarti tautan sudah kedaluwarsa, sudah pernah dipakai, atau terpotong saat disalin. Masukkan email Anda pada halaman tersebut, lalu tekan **Kirim Ulang Email Verifikasi** untuk mendapatkan tautan baru."
          }
        ]
      },
      {
        "id": "bagian-2-3",
        "nomor": "2.3",
        "judul": "Masuk ke Sistem",
        "blok": [
          {
            "jenis": "langkah",
            "butir": [
              {
                "teks": "Pilih **Masuk** di bagian atas halaman."
              },
              {
                "teks": "Isi **Email** dan **Kata sandi**, lalu tekan tombol **Masuk**."
              },
              {
                "teks": "Jika berhasil, halaman **Dashboard** akan tampil."
              }
            ]
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-2-3.webp",
            "nomor": "2.3",
            "keterangan": "Halaman Masuk",
            "lebar": 640,
            "tinggi": 700
          },
          {
            "jenis": "catatan",
            "teks": "**Catatan:** akun yang belum memverifikasi email belum dapat dipakai masuk. Demi keamanan, percobaan masuk yang salah berulang kali akan dibatasi sementara."
          }
        ]
      },
      {
        "id": "bagian-2-4",
        "nomor": "2.4",
        "judul": "Mengatur Ulang Kata Sandi",
        "blok": [
          {
            "jenis": "langkah",
            "butir": [
              {
                "teks": "Pada halaman Masuk, pilih **Lupa kata sandi?**."
              },
              {
                "teks": "Masukkan email akun Anda, lalu tekan **Kirim Tautan**."
              },
              {
                "teks": "Buka email dari Nadalaya, lalu klik tautan atur ulang kata sandi."
              },
              {
                "teks": "Isi **Kata sandi baru** dan **Konfirmasi kata sandi baru** (minimal 8 karakter), lalu tekan **Simpan Kata Sandi**."
              },
              {
                "teks": "Setelah muncul pesan **\"Kata sandi berhasil diubah\"**, masuk kembali dengan kata sandi baru."
              }
            ]
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-2-4.webp",
            "nomor": "2.4",
            "keterangan": "Halaman Atur Ulang Kata Sandi",
            "lebar": 640,
            "tinggi": 555
          },
          {
            "jenis": "paragraf",
            "teks": "Tautan atur ulang hanya berlaku satu kali dan dalam waktu terbatas. Jika muncul pesan **\"Tautan kedaluwarsa\"**, tekan **Minta Tautan Baru**."
          }
        ]
      },
      {
        "id": "bagian-2-5",
        "nomor": "2.5",
        "judul": "Mengubah Profil",
        "blok": [
          {
            "jenis": "langkah",
            "butir": [
              {
                "teks": "Klik lingkaran inisial nama Anda di pojok kanan atas, lalu pilih **Profil**."
              },
              {
                "teks": "Ubah **Nama lengkap**, lalu tekan **Simpan**."
              },
              {
                "teks": "Pesan **\"Nama berhasil diperbarui.\"** menandakan perubahan sudah tersimpan."
              }
            ]
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-2-5.webp",
            "nomor": "2.5",
            "keterangan": "Halaman Profil",
            "lebar": 1420,
            "tinggi": 940
          },
          {
            "jenis": "paragraf",
            "teks": "Email tidak dapat diubah. Dari halaman Profil, Anda juga dapat membuka halaman langganan melalui tombol **Kelola Langganan**."
          }
        ]
      },
      {
        "id": "bagian-2-6",
        "nomor": "2.6",
        "judul": "Keluar dari Sistem",
        "blok": [
          {
            "jenis": "langkah",
            "butir": [
              {
                "teks": "Klik lingkaran inisial nama Anda di pojok kanan atas, lalu pilih **Keluar**."
              },
              {
                "teks": "Pada jendela **\"Keluar dari Nadalaya?\"**, tekan **Keluar**."
              }
            ]
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-2-6.webp",
            "nomor": "2.6",
            "keterangan": "Konfirmasi keluar dari sistem",
            "lebar": 622,
            "tinggi": 267
          },
          {
            "jenis": "paragraf",
            "teks": "Setelah keluar, Anda perlu masuk kembali untuk melanjutkan latihan. Gunakan menu Keluar terutama saat memakai perangkat bersama."
          }
        ]
      }
    ]
  },
  {
    "id": "bab-3",
    "nomor": "3",
    "judul": "Dashboard dan Menu",
    "pengantar": [],
    "subbab": [
      {
        "id": "bagian-3-1",
        "nomor": "3.1",
        "judul": "Dashboard",
        "blok": [
          {
            "jenis": "paragraf",
            "teks": "Dashboard adalah halaman pertama setelah masuk. Halaman ini menampilkan ringkasan akun Anda:"
          },
          {
            "jenis": "daftar",
            "butir": [
              {
                "teks": "**Status paket**: paket yang sedang aktif beserta sisa masa aktifnya."
              },
              {
                "teks": "**Sisa kuota hari ini**: sisa analisis untuk pengguna Gratis (3 per hari, diperbarui pukul 00.00 WIB), atau \"Tanpa batas\" untuk Premium."
              },
              {
                "teks": "**Materi terakhir** dan **Skor terbaru** dari latihan terakhir Anda."
              },
              {
                "teks": "**Sebelum mulai latihan**: tiga tips agar skor lebih akurat, yaitu memakai headphone, berlatih di ruangan tenang, dan mengizinkan akses mikrofon."
              }
            ]
          },
          {
            "jenis": "paragraf",
            "teks": "Tekan **Mulai Latihan** untuk langsung menuju daftar materi."
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-3-1.webp",
            "nomor": "3.1",
            "keterangan": "Halaman Dashboard",
            "lebar": 1440,
            "tinggi": 760
          }
        ]
      },
      {
        "id": "bagian-3-2",
        "nomor": "3.2",
        "judul": "Menu Navigasi",
        "blok": [
          {
            "jenis": "tabel",
            "nomor": "3.1",
            "judul": "Menu Navigasi Pengguna",
            "kepala": [
              "Menu",
              "Fungsi"
            ],
            "baris": [
              [
                "Dashboard",
                "Ringkasan paket, kuota, dan latihan terakhir."
              ],
              [
                "Materi",
                "Daftar materi latihan yang dapat disaring menurut jenis dan tingkat."
              ],
              [
                "Riwayat",
                "Catatan latihan yang pernah dilakukan (khusus Premium)."
              ],
              [
                "Progres",
                "Grafik perkembangan skor (khusus Premium)."
              ],
              [
                "Langganan",
                "Status paket, Uji Coba Premium, dan pembelian paket."
              ]
            ]
          },
          {
            "jenis": "paragraf",
            "teks": "Pada ponsel, menu ini tampil sebagai bilah navigasi di bagian bawah layar."
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-3-2.webp",
            "nomor": "3.2",
            "keterangan": "Tampilan Dashboard dan menu bawah di ponsel",
            "lebar": 738,
            "tinggi": 1260
          }
        ]
      }
    ]
  },
  {
    "id": "bab-4",
    "nomor": "4",
    "judul": "Berlatih",
    "pengantar": [],
    "subbab": [
      {
        "id": "bagian-4-1",
        "nomor": "4.1",
        "judul": "Memilih Materi",
        "blok": [
          {
            "jenis": "langkah",
            "butir": [
              {
                "teks": "Pilih menu **Materi**."
              },
              {
                "teks": "Bila perlu, saring materi dengan tombol jenis (**Tangga Nada**, **Interval**, **Melodi**) dan pilihan tingkat (**Dasar**, **Menengah**, **Mahir**)."
              },
              {
                "teks": "Klik kartu materi yang ingin dilatih."
              }
            ]
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-4-1.webp",
            "nomor": "4.1",
            "keterangan": "Halaman Daftar Materi",
            "lebar": 1420,
            "tinggi": 968
          },
          {
            "jenis": "paragraf",
            "teks": "Materi bertanda **gembok** adalah materi Premium. Jika pengguna Gratis membukanya, tampil halaman **\"Materi ini khusus Premium\"** dengan pilihan untuk melihat paket Premium atau mengaktifkan uji coba gratis 7 hari."
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-4-2.webp",
            "nomor": "4.2",
            "keterangan": "Halaman Materi ini khusus Premium",
            "lebar": 1440,
            "tinggi": 935
          },
          {
            "jenis": "paragraf",
            "teks": "Jika kuota hari ini sudah habis, tampil halaman **\"Kuota analisis hari ini sudah habis\"**. Kuota akan diperbarui pukul 00.00 WIB, atau Anda dapat beralih ke Premium untuk analisis tanpa batas."
          }
        ]
      },
      {
        "id": "bagian-4-2",
        "nomor": "4.2",
        "judul": "Halaman Latihan",
        "blok": [
          {
            "jenis": "paragraf",
            "teks": "Halaman latihan berisi tiga langkah berurutan: **1. Dengarkan acuan**, **2. Rekam nyanyian**, dan **3. Analisis dan hasil**. Judul materi, jenis, tingkat, dan tempo tampil di bagian atas."
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-4-3.webp",
            "nomor": "4.3",
            "keterangan": "Halaman Latihan",
            "lebar": 1420,
            "tinggi": 1515
          }
        ]
      },
      {
        "id": "bagian-4-3",
        "nomor": "4.3",
        "judul": "Mendengarkan Acuan dan Membaca Notasi",
        "blok": [
          {
            "jenis": "langkah",
            "butir": [
              {
                "teks": "Pakai headphone."
              },
              {
                "teks": "Tekan **Putar Acuan**. Nada acuan diputar sesuai tempo materi, dan not yang sedang berbunyi disorot pada notasi balok."
              },
              {
                "teks": "Dengarkan beberapa kali sambil membaca notasi sampai Anda hafal urutan nadanya."
              }
            ]
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-4-4.webp",
            "nomor": "4.4",
            "keterangan": "Notasi balok dan tombol Putar Acuan",
            "lebar": 1240,
            "tinggi": 405
          }
        ]
      },
      {
        "id": "bagian-4-4",
        "nomor": "4.4",
        "judul": "Merekam Nyanyian",
        "blok": [
          {
            "jenis": "langkah",
            "butir": [
              {
                "teks": "Tekan **Rekam**. Saat pertama kali, izinkan akses mikrofon pada jendela yang muncul di browser."
              },
              {
                "teks": "Nyanyikan materi satu kali tanpa acuan. Acuan otomatis berhenti saat perekaman dimulai. Batang hijau pada indikator level suara menandakan suara Anda terdengar dengan baik."
              },
              {
                "teks": "Tekan **Berhenti** setelah selesai bernyanyi. Perekaman juga berhenti otomatis setelah 60 detik."
              },
              {
                "teks": "Tekan **Dengarkan Ulang** untuk memeriksa rekaman, atau **Rekam Ulang** untuk mengulang."
              }
            ]
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-4-5.webp",
            "nomor": "4.5",
            "keterangan": "Perekaman suara",
            "lebar": 1240,
            "tinggi": 395
          },
          {
            "jenis": "catatan",
            "teks": "**Catatan:** rekaman minimal 2 detik. Rekaman hanya tersimpan sementara di browser dan tidak diunggah ke server."
          }
        ]
      },
      {
        "id": "bagian-4-5",
        "nomor": "4.5",
        "judul": "Menganalisis Rekaman",
        "blok": [
          {
            "jenis": "langkah",
            "butir": [
              {
                "teks": "Tekan **Analisis**."
              },
              {
                "teks": "Sistem memeriksa kuota, memuat model analisis, lalu menganalisis nada. Kemajuan proses ditampilkan dalam persen."
              },
              {
                "teks": "Setelah selesai, hasil latihan tampil dan disimpan ke riwayat. Riwayat hanya dapat dibuka oleh pengguna Premium dan Uji Coba Premium. Hasil latihan selama memakai paket Gratis tetap tersimpan dan dapat dilihat setelah beralih ke Premium."
              }
            ]
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-4-6.webp",
            "nomor": "4.6",
            "keterangan": "Proses analisis nada",
            "lebar": 1240,
            "tinggi": 755
          },
          {
            "jenis": "paragraf",
            "teks": "Analisis pertama membutuhkan waktu lebih lama karena model CREPE (sekitar 2 MB) diunduh lalu disimpan di browser. Analisis berikutnya lebih cepat. Bila analisis gagal, misalnya karena suara tidak terdeteksi, **kuota Anda tidak berkurang**."
          }
        ]
      },
      {
        "id": "bagian-4-6",
        "nomor": "4.6",
        "judul": "Membaca Hasil Latihan",
        "blok": [
          {
            "jenis": "paragraf",
            "teks": "Hasil latihan terdiri atas tiga bagian:"
          },
          {
            "jenis": "daftar",
            "butir": [
              {
                "teks": "**Skor akurasi (0-100)** beserta kategorinya, seperti pada Tabel 4.1."
              },
              {
                "teks": "**Grafik nada**: garis nada acuan dibandingkan dengan nyanyian Anda. Nada yang meleset lebih dari 50 cent ditandai segitiga merah. Tekan **Lihat sebagai tabel** untuk melihat hasil nada demi nada."
              },
              {
                "teks": "**Daftar nada meleset**: nada yang terlalu tinggi, terlalu rendah, atau tidak terdeteksi, beserta besar selisihnya dalam cent."
              }
            ]
          },
          {
            "jenis": "tabel",
            "nomor": "4.1",
            "judul": "Kategori Skor Akurasi",
            "kepala": [
              "Skor",
              "Kategori",
              "Saran"
            ],
            "baris": [
              [
                "80-100",
                "Sangat baik",
                "Nada Anda sudah tepat. Coba materi dengan tingkat lebih tinggi."
              ],
              [
                "50-79",
                "Cukup baik",
                "Perhatikan nada yang meleset, lalu ulangi latihan."
              ],
              [
                "0-49",
                "Perlu latihan lagi",
                "Dengarkan acuan beberapa kali sebelum merekam ulang."
              ]
            ]
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-4-7.webp",
            "nomor": "4.7",
            "keterangan": "Hasil latihan: skor, grafik nada, dan nada meleset",
            "lebar": 1225,
            "tinggi": 1965
          },
          {
            "jenis": "catatan",
            "teks": "**Catatan:** skor hanya menilai ketepatan tinggi nada. Ritme dan kualitas suara tidak dinilai. Bernyanyi satu oktaf lebih rendah atau lebih tinggi dari acuan, atau sedikit lebih cepat atau lambat, tetap dinilai sesuai ketepatan nadanya."
          }
        ]
      },
      {
        "id": "bagian-4-7",
        "nomor": "4.7",
        "judul": "Mengulang Latihan",
        "blok": [
          {
            "jenis": "paragraf",
            "teks": "Tekan **Latih Lagi** untuk mengulang materi yang sama, atau **Kembali ke Daftar Materi** untuk memilih materi lain. Bagi pengguna Gratis, setiap analisis ulang tetap mengurangi kuota harian."
          }
        ]
      }
    ]
  },
  {
    "id": "bab-5",
    "nomor": "5",
    "judul": "Riwayat dan Progres",
    "pengantar": [
      {
        "jenis": "paragraf",
        "teks": "Fitur pada bab ini khusus untuk pengguna **Premium** dan peserta **Uji Coba Premium**. Pengguna Gratis yang membuka menu Riwayat atau Progres akan melihat ajakan untuk beralih ke Premium."
      }
    ],
    "subbab": [
      {
        "id": "bagian-5-1",
        "nomor": "5.1",
        "judul": "Melihat Riwayat Latihan",
        "blok": [
          {
            "jenis": "langkah",
            "butir": [
              {
                "teks": "Pilih menu **Riwayat**."
              },
              {
                "teks": "Daftar latihan tampil beserta nama materi, skor, dan tanggal, diurutkan dari yang terbaru."
              },
              {
                "teks": "Klik salah satu latihan untuk membuka **Detail Riwayat**, yang menampilkan skor, grafik nada, dan nada meleset seperti saat latihan selesai."
              }
            ]
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-5-1.webp",
            "nomor": "5.1",
            "keterangan": "Halaman Riwayat Latihan",
            "lebar": 1420,
            "tinggi": 968
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-5-2.webp",
            "nomor": "5.2",
            "keterangan": "Halaman Detail Riwayat",
            "lebar": 1140,
            "tinggi": 940
          }
        ]
      },
      {
        "id": "bagian-5-2",
        "nomor": "5.2",
        "judul": "Menghapus Satu Riwayat",
        "blok": [
          {
            "jenis": "langkah",
            "butir": [
              {
                "teks": "Pada halaman Riwayat, tekan ikon **tempat sampah** di baris latihan yang ingin dihapus. Dari halaman Detail Riwayat, tekan **Hapus Latihan Ini**."
              },
              {
                "teks": "Pada jendela **\"Hapus latihan ini?\"**, periksa nama materi, tanggal, dan skornya, lalu tekan **Hapus**."
              },
              {
                "teks": "Pesan **\"Latihan dihapus.\"** menandakan riwayat sudah terhapus."
              }
            ]
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-5-3.webp",
            "nomor": "5.3",
            "keterangan": "Konfirmasi hapus satu latihan",
            "lebar": 620,
            "tinggi": 330
          }
        ]
      },
      {
        "id": "bagian-5-3",
        "nomor": "5.3",
        "judul": "Menghapus Semua Riwayat",
        "blok": [
          {
            "jenis": "langkah",
            "butir": [
              {
                "teks": "Pada halaman Riwayat, tekan **Hapus Semua Riwayat**."
              },
              {
                "teks": "Pada jendela **\"Hapus semua riwayat?\"**, tekan **Hapus Semua**."
              },
              {
                "teks": "Pesan **\"Semua riwayat dihapus.\"** menandakan seluruh riwayat sudah terhapus, dan grafik progres akan dimulai dari awal."
              }
            ]
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-5-4.webp",
            "nomor": "5.4",
            "keterangan": "Konfirmasi hapus semua riwayat",
            "lebar": 620,
            "tinggi": 357
          },
          {
            "jenis": "catatan",
            "teks": "**Penting:** riwayat yang dihapus tidak dapat dikembalikan. Menghapus riwayat tidak menambah kuota analisis harian."
          }
        ]
      },
      {
        "id": "bagian-5-4",
        "nomor": "5.4",
        "judul": "Melihat Grafik Progres",
        "blok": [
          {
            "jenis": "langkah",
            "butir": [
              {
                "teks": "Pilih menu **Progres**."
              },
              {
                "teks": "Lihat ringkasan **Jumlah latihan**, **Rata-rata skor**, dan **Skor tertinggi**."
              },
              {
                "teks": "Lihat grafik **Perkembangan skor per jenis materi** untuk memantau kesiapan Anda menghadapi tes."
              }
            ]
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-5-5.webp",
            "nomor": "5.5",
            "keterangan": "Halaman Grafik Progres",
            "lebar": 1440,
            "tinggi": 935
          },
          {
            "jenis": "paragraf",
            "teks": "Grafik progres tampil setelah Anda menyelesaikan minimal dua latihan."
          }
        ]
      }
    ]
  },
  {
    "id": "bab-6",
    "nomor": "6",
    "judul": "Langganan",
    "pengantar": [],
    "subbab": [
      {
        "id": "bagian-6-1",
        "nomor": "6.1",
        "judul": "Mengaktifkan Uji Coba Premium",
        "blok": [
          {
            "jenis": "langkah",
            "butir": [
              {
                "teks": "Pilih menu **Langganan**."
              },
              {
                "teks": "Tekan **Coba Premium 7 Hari**."
              },
              {
                "teks": "Pesan **\"Uji Coba Premium aktif\"** tampil, dan semua materi serta fitur Premium terbuka selama 7 hari."
              }
            ]
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-6-1.webp",
            "nomor": "6.1",
            "keterangan": "Halaman Langganan",
            "lebar": 1440,
            "tinggi": 1297
          },
          {
            "jenis": "paragraf",
            "teks": "Uji coba hanya dapat diaktifkan satu kali per akun dan tidak tersedia bagi akun yang sedang berlangganan Premium. Setelah 7 hari, akun otomatis kembali ke paket Gratis."
          }
        ]
      },
      {
        "id": "bagian-6-2",
        "nomor": "6.2",
        "judul": "Membeli Paket Premium",
        "blok": [
          {
            "jenis": "langkah",
            "butir": [
              {
                "teks": "Pilih menu **Langganan**, lalu pilih paket **Premium** (Rp39.000 untuk 30 hari) atau **Paket Persiapan Tes** (Rp99.000 untuk 90 hari)."
              },
              {
                "teks": "Tekan tombol **Bayar** pada paket yang dipilih."
              },
              {
                "teks": "Jendela pembayaran Midtrans akan muncul. Pilih salah satu metode yang tersedia, misalnya Virtual Account bank atau dompet digital, lalu ikuti petunjuknya."
              },
              {
                "teks": "Selesaikan pembayaran melalui ATM, mobile banking, atau aplikasi dompet digital dalam **1 jam**. Sisa waktunya tampil di bagian atas jendela pembayaran."
              },
              {
                "teks": "Anda diarahkan ke halaman **Status Pembayaran**. Paket aktif otomatis setelah pembayaran terkonfirmasi."
              }
            ]
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-6-2.webp",
            "nomor": "6.2",
            "keterangan": "Jendela pembayaran Midtrans",
            "lebar": 1440,
            "tinggi": 955
          },
          {
            "jenis": "catatan",
            "teks": "**Catatan:** data pembayaran diisi di halaman Midtrans dan tidak disimpan oleh Nadalaya. Langganan tidak diperpanjang otomatis."
          }
        ]
      },
      {
        "id": "bagian-6-3",
        "nomor": "6.3",
        "judul": "Memeriksa Status Pembayaran",
        "blok": [
          {
            "jenis": "paragraf",
            "teks": "Halaman Status Pembayaran menampilkan ringkasan transaksi (ID pesanan, paket, nominal, metode pembayaran, dan tanggal) serta salah satu status pada Tabel 6.1. Status diperiksa otomatis setiap beberapa detik; tekan **Periksa Lagi** untuk memeriksa secara manual."
          },
          {
            "jenis": "tabel",
            "nomor": "6.1",
            "judul": "Status Pembayaran",
            "kepala": [
              "Status",
              "Arti"
            ],
            "baris": [
              [
                "Menunggu pembayaran",
                "Pesanan dibuat dan menunggu dibayar sebelum batas waktu."
              ],
              [
                "Pembayaran berhasil",
                "Pembayaran diterima dan paket sudah aktif."
              ],
              [
                "Pembayaran gagal",
                "Pembayaran ditolak atau dibatalkan. Coba lagi dari halaman Langganan."
              ],
              [
                "Batas waktu pembayaran habis",
                "Pesanan kedaluwarsa. Buat pesanan baru dari halaman Langganan."
              ]
            ]
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-6-3.webp",
            "nomor": "6.3",
            "keterangan": "Halaman Status Pembayaran",
            "lebar": 1440,
            "tinggi": 935
          }
        ]
      },
      {
        "id": "bagian-6-4",
        "nomor": "6.4",
        "judul": "Memperpanjang Paket",
        "blok": [
          {
            "jenis": "paragraf",
            "teks": "Selama paket Premium atau Uji Coba Premium masih aktif, halaman Langganan menampilkan bagian **Perpanjang paket**. Pembelian baru akan **menambah** masa aktif dari tanggal berakhir paket saat ini, sehingga sisa masa aktif tidak hilang."
          },
          {
            "jenis": "paragraf",
            "teks": "Bila sisa masa aktif paket Premium atau Uji Coba Premium tinggal **7 hari atau kurang**, Dashboard dan halaman Langganan menampilkan **pengingat** berisi tanggal berakhirnya paket. Tekan **Perpanjang Paket** (untuk Premium) atau **Beli Premium** (untuk Uji Coba Premium) pada pengingat tersebut untuk langsung menuju pilihan paket."
          }
        ]
      },
      {
        "id": "bagian-6-5",
        "nomor": "6.5",
        "judul": "Melihat Riwayat Pembayaran",
        "blok": [
          {
            "jenis": "langkah",
            "butir": [
              {
                "teks": "Pilih menu **Langganan**, lalu gulir ke bagian **Riwayat pembayaran** di bawah pilihan paket."
              },
              {
                "teks": "Daftar menampilkan hingga 20 pembayaran terakhir beserta **ID pesanan**, **paket**, **nominal**, **metode**, **status**, dan **tanggal**."
              },
              {
                "teks": "Untuk pembayaran berstatus **Tertunda**, tekan **Lihat status** untuk membuka halaman Status Pembayaran, lalu tekan **Periksa Lagi** untuk melihat status terbaru. Jika jendela pembayaran sudah tertutup sebelum Anda membayar, lakukan pembelian baru. Pesanan lama akan kedaluwarsa otomatis."
              }
            ]
          },
          {
            "jenis": "gambar",
            "berkas": "/panduan/gambar-6-4.webp",
            "nomor": "6.4",
            "keterangan": "Riwayat pembayaran",
            "lebar": 1242,
            "tinggi": 318
          },
          {
            "jenis": "catatan",
            "teks": "**Catatan:** simpan ID pesanan bila ingin menanyakan pembayaran melalui email official.nadalaya@gmail.com."
          }
        ]
      }
    ]
  },
  {
    "id": "bab-7",
    "nomor": "7",
    "judul": "Mengatasi Masalah",
    "pengantar": [
      {
        "jenis": "paragraf",
        "teks": "Tabel berikut berisi pesan yang mungkin muncul saat memakai Nadalaya beserta cara mengatasinya."
      },
      {
        "jenis": "tabel",
        "nomor": "7.1",
        "judul": "Masalah Umum dan Solusinya",
        "kepala": [
          "Pesan atau masalah",
          "Cara mengatasi"
        ],
        "baris": [
          [
            "Email verifikasi tidak masuk",
            "Periksa folder Spam, lalu tekan Kirim Ulang Email setelah 60 detik."
          ],
          [
            "Tautan verifikasi tidak berlaku",
            "Minta tautan baru dengan Kirim Ulang Email Verifikasi."
          ],
          [
            "Akun Anda telah dinonaktifkan",
            "Akun dibekukan oleh admin. Hubungi pengelola Nadalaya."
          ],
          [
            "Izin mikrofon ditolak",
            "Ubah izin mikrofon pada pengaturan situs di browser, muat ulang halaman, lalu tekan Rekam lagi."
          ],
          [
            "Mikrofon tidak ditemukan",
            "Pastikan mikrofon atau headset sudah terpasang, lalu coba lagi."
          ],
          [
            "Mikrofon sedang dipakai aplikasi lain",
            "Tutup aplikasi lain yang memakai mikrofon, misalnya aplikasi rapat daring."
          ],
          [
            "Koneksi tidak aman",
            "Buka Nadalaya melalui alamat yang diawali https://."
          ],
          [
            "Browser tidak mendukung perekaman",
            "Gunakan Google Chrome, Microsoft Edge, atau Mozilla Firefox versi terbaru."
          ],
          [
            "Rekaman terlalu pendek",
            "Rekam ulang dengan durasi minimal 2 detik."
          ],
          [
            "Suara tidak terdeteksi, silakan rekam ulang",
            "Bernyanyi lebih dekat ke mikrofon di ruangan yang tenang. Kuota tidak berkurang."
          ],
          [
            "Model analisis gagal dimuat",
            "Periksa koneksi internet, lalu tekan Coba Lagi. Kuota tidak berkurang."
          ],
          [
            "Audio diblokir browser",
            "Tekan Putar Acuan sekali lagi. Jika tetap tidak berbunyi, buka pengaturan situs (ikon gembok di bilah alamat), lalu izinkan Suara."
          ],
          [
            "Kuota analisis hari ini sudah habis",
            "Tunggu hingga pukul 00.00 WIB, atau beralih ke Premium."
          ],
          [
            "Materi ini khusus Premium",
            "Aktifkan Uji Coba Premium atau beli paket Premium."
          ],
          [
            "Halaman pembayaran Midtrans belum dapat dimuat",
            "Periksa koneksi, muat ulang halaman, lalu coba lagi."
          ]
        ]
      },
      {
        "jenis": "paragraf",
        "teks": "Untuk penjelasan istilah musik dan istilah fitur, buka halaman **Glosarium** di Nadalaya atau dokumen **Glosarium Nadalaya**."
      }
    ],
    "subbab": []
  }
];
