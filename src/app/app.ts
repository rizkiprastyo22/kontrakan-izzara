import { AfterViewInit, ChangeDetectionStrategy, Component } from '@angular/core';
import { initKontrakan } from './kontrakan-logic';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  <!-- Center-Stage Architectural Splash Screen -->
  <div id="preloader" class="preloader" role="status" aria-live="polite" aria-busy="true">
    <div class="preloader-top">
      <span class="preloader-tag">Pamulang, Tangerang Selatan</span>
      <button type="button" id="skipPreloaderBtn" class="preloader-skip" data-action="skip-preloader">Lewati</button>
    </div>
    <div class="preloader-stage">
      <div class="preloader-crest" aria-hidden="true">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path id="splashRoof" d="M3 10.5L12 3l9 7.5" />
          <path id="splashBody" d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10" />
          <path id="splashDoor" d="M10 21v-5.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V21" />
        </svg>
      </div>
      <div class="preloader-brand serif">Cluster Izzara Serpong</div>
      <p class="preloader-sub">Pulang Jadi Tenang</p>
    </div>
    <div class="preloader-bottom">
      <div class="preloader-count tabular"><span id="preloaderNum">00</span>%</div>
      <div class="preloader-track"><div id="preloaderFill" class="preloader-fill"></div></div>
    </div>
  </div>

  <div id="scrollProgress" class="scroll-progress" aria-hidden="true"></div>

  <header class="site-header">
    <div class="container header-inner">
      <a href="#" class="brand">
        <span class="brand-name">Cluster Izzara Serpong</span>
        <span class="brand-sub">Pamulang, Tangerang Selatan</span>
      </a>
      <nav class="nav-links" aria-label="Navigasi utama">
        <a href="#hemat">Hemat Modal</a>
        <a href="#suasana-harian">Sehari di Sini</a>
        <a href="#gaya-hidup">Kecocokan</a>
        <a href="#lokasi">Lokasi</a>
        <a href="#simulasi">Hitung Sewa</a>
        <a href="#faq">FAQ</a>
      </nav>
      <div class="header-actions">
        <a href="#kontak" class="header-cta">
          <span data-icon="calendar" data-size="15"></span>
          <span>Survei</span>
        </a>
        <button type="button" id="menuBtn" class="menu-btn" data-action="menu" aria-label="Buka menu navigasi" aria-expanded="false">
          <span id="menuBtnIcon" data-icon="menu" data-size="18"></span>
        </button>
      </div>
    </div>
    <nav id="mobileNav" class="mobile-nav" aria-label="Menu seluler">
      <a href="#hemat" data-action="mobile-nav-close">Bandingkan Biaya Awal</a>
      <a href="#suasana-harian" data-action="mobile-nav-close">Bayangkan Sehari di Sini</a>
      <a href="#gaya-hidup" data-action="mobile-nav-close">Kecocokan Penghuni</a>
      <a href="#lokasi" data-action="mobile-nav-close">Lokasi &amp; Google Maps</a>
      <a href="#simulasi" data-action="mobile-nav-close">Rincian &amp; Hitung Biaya</a>
      <a href="#faq" data-action="mobile-nav-close">Pertanyaan Umum (FAQ)</a>
      <a href="#kontak" data-action="mobile-nav-close">Kontak Pemilik</a>
    </nav>
  </header>

  <main>
    <!-- Hero (Above-the-Fold Split: Pure Immersion, Zero Price, Zero Copy Brochure CTA) -->
    <section class="hero">
      <div class="container">
        <div class="hero-layout">
          <div class="hero-copy">
            <span class="hero-eyebrow">Disewakan Langsung oleh Pemilik di Cluster Izzara Serpong, Pamulang</span>
            <h1 class="hero-title serif">
              <span class="line-mask"><span class="hero-line">Rumah yang terasa hangat</span></span>
            </h1>
            <p class="hero-desc">
              Rumah seluas 80 m² ini sudah direnovasi penuh dan berada di dalam cluster yang bersih dan tertata. Mulai dari kitchen set dengan kompor tanam, meja bar, gorden, sampai kanopi carport sudah terpasang, sehingga Anda bisa langsung menata ruang tanpa repot renovasi lagi.
            </p>
            <div class="hero-highlights">
              <span class="hero-hi-item"><span data-icon="home" data-size="14"></span> LT/LB 80 m² Full Renovasi</span>
              <span class="hero-hi-item"><span data-icon="chef-hat" data-size="14"></span> Full Kitchen Set &amp; Meja Bar</span>
              <span class="hero-hi-item"><span data-icon="bed" data-size="14"></span> 2 Kamar Tidur + Ruang Multi</span>
              <span class="hero-hi-item"><span data-icon="shield-check" data-size="14"></span> Tanpa Deposit &amp; Tanpa Perantara</span>
            </div>
            <div class="hero-actions">
              <a href="#suasana-harian" class="btn-primary">
                <span>Rasakan Sehari di Rumah Ini</span>
              </a>
              <a id="heroWaBtn" href="https://wa.me/6285364646010?text=Halo%20Vany%2C%20saya%20tertarik%20melihat%20rumah%20Cluster%20Izzara%20Serpong.%20Boleh%20info%20jadwal%20survei%3F" target="_blank" rel="noopener noreferrer" class="btn-ghost">
                <span data-icon="whatsapp" data-size="17"></span>
                <span>Jadwalkan Survei</span>
              </a>
            </div>
          </div>

          <div id="heroStage" class="hero-stage">
            <div class="hero-img-wrap" data-action="hero-lightbox" role="button" tabindex="0" aria-label="Perbesar foto fasad depan">
              <img id="heroImg" src="assets/hero-facade.jpg" width="1280" height="960" fetchpriority="high" alt="Tampak depan rumah Cluster Izzara Serpong Pamulang" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Pilar 2: Perbandingan Biaya Awal & Nilai Tanpa Harga Sewa -->
    <section id="hemat" class="section section-white">
      <div class="container">
        <div class="section-head">
          <h2 class="section-title serif">Biaya awal yang Anda hemat dibanding rumah kosong</h2>
          <p class="section-sub">Sebelum bicara harga sewa, bayangkan berapa banyak tabungan dan waktu yang tidak perlu Anda buang di minggu pertama pindahan</p>
        </div>
        <div id="compareGrid" class="compare-grid"></div>
        <div class="compare-bridge">
          <div class="compare-bridge-copy">
            <strong>Semua kelengkapan di atas bebas dari biaya siluman</strong>
            <span>Sekarang bayangkan nikmatnya keseharian tinggal di rumah ini</span>
          </div>
          <a href="#suasana-harian" class="btn-ghost compare-bridge-cta">
            <span>Ikuti Tur</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Pilar 1 & 5: Bayangkan Sehari Tinggal di Sini (6 Foto Unik Asli Berdasarkan Jam) -->
    <section id="suasana-harian" class="section">
      <div class="container">
        <div class="section-head">
          <h2 class="section-title serif">Bayangkan sehari tinggal di rumah ini</h2>
          <p class="section-sub">Dari kopi pagi di meja bar sampai istirahat malam, ikuti alur keseharian lewat enam foto asli tiap ruangan</p>
        </div>

        <!-- Bar Pilihan Jam (Mobile & Desktop) -->
        <div id="dayPills" class="day-pills" role="tablist" aria-label="Pilih waktu keseharian"></div>

        <!-- Desktop: Sticky Split Tour; Mobile: Kartu Alur Jam + Foto Inline -->
        <div class="room-tour">
          <div id="roomTourList" class="room-tour-list"></div>
          <div class="room-tour-visual">
            <div id="tourFrame" class="tour-frame" data-action="tour-lightbox" role="button" tabindex="0" aria-label="Perbesar foto ruangan">
              <img id="tourImg" src="assets/kitchen-set.jpg" width="900" height="1600" alt="Pagi di Dapur Cluster Izzara" />
            </div>
            <div class="tour-bar">
              <div>
                <div id="tourCounter" class="label-sm tabular">Pukul 06.30 WIB, Pagi di Dapur</div>
                <div id="tourCaption" style="font-size:14px;font-weight:700;margin-top:2px;">Kopi hangat pertama di meja bar sendiri</div>
              </div>
              <button type="button" data-action="tour-lightbox" class="btn-ghost" style="min-height:44px;padding:8px 14px;font-size:13px;">
                <span data-icon="maximize" data-size="14"></span>
                <span>Semua Foto (6)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Pilar 3: Kecocokan Penghuni -->
    <section id="gaya-hidup" class="section section-white">
      <div class="container">
        <div class="section-head">
          <h2 class="section-title serif">Lihat kecocokan unit sesuai kebutuhan Anda</h2>
          <p class="section-sub">Pilih tipe hunian sesuai profil Anda</p>
        </div>
        <div id="lifestyleTabs" class="lifestyle-tabs"></div>
        <div id="lifestyleBox" class="lifestyle-box"></div>
      </div>
    </section>

    <!-- Lokasi & Estimasi Waktu Tempuh (Menit) -->
    <section id="lokasi" class="section">
      <div class="container">
        <div class="section-head">
          <h2 class="section-title serif">Lokasi di Pamulang dan estimasi waktu tempuh</h2>
          <p class="section-sub">Perkiraan waktu berkendara normal dari Cluster Izzara Serpong menuju lokasi sekitar</p>
        </div>
        <div class="loc-grid">
          <div class="map-box">
            <div class="map-placeholder" role="img" aria-label="Ilustrasi titik lokasi Cluster Izzara Serpong di Pamulang">
              <span class="map-pin" data-icon="map-pin" data-size="34"></span>
              <strong>Cluster Izzara Serpong</strong>
              <span>Pamulang, Tangerang Selatan</span>
              <span class="map-placeholder-note">Buka Google Maps untuk titik lokasi dan rute paling akurat.</span>
            </div>
            <div class="map-foot">
              <div><div class="label-sm">Lokasi Unit</div><div style="font-size:14px;font-weight:600;">Cluster Izzara Serpong, Pamulang, Tangerang Selatan</div></div>
              <a href="https://share.google/zXK6r8Z4RTMPcwkiP" target="_blank" rel="noopener noreferrer" class="btn-primary" style="min-height:44px;padding:10px 18px;font-size:13px;">
                <span data-icon="external-link" data-size="14"></span><span>Buka Google Maps</span>
              </a>
            </div>
          </div>
          <div id="accessList" class="panel" style="display:flex;flex-direction:column;justify-content:center;"></div>
        </div>
      </div>
    </section>

    <!-- Pilar 4 & 5: Spill Harga Resmi + Kondisi Unit & Kalkulator Tanpa Biaya Siluman -->
    <section id="simulasi" class="section section-white">
      <div class="container">
        <div class="section-head">
          <h2 class="section-title serif">Semua biaya resmi, transparan, dan bebas biaya siluman</h2>
          <p class="section-sub">Setelah membayangkan tinggal di dalamnya, berikut angka sewa resmi beserta seluruh ketentuan daya listrik, perabot, dan IPL tanpa ada yang disembunyikan</p>
        </div>

        <div id="priceRevealCard" class="price-reveal-card">
          <div class="price-reveal-left">
            <span class="label-sm" style="color:var(--primary);">Harga Resmi Langsung dari Pemilik</span>
            <h3 class="price-reveal-title serif">Sudah termasuk full kitchen set, meja bar, gorden, dan nol biaya perantara</h3>
            <p class="price-reveal-sub">Apa yang tertulis di halaman ini adalah seluruh biaya yang berlaku. Tidak ada biaya admin tersembunyi, tidak ada komisi agen, dan tidak ada dana deposit yang ditahan.</p>
          </div>
          <div class="price-reveal-right">
            <div class="price-reveal-num tabular">Rp 30.000.000</div>
            <div class="price-reveal-unit">per tahun Net (setara Rp 2,5 juta per bulan)</div>
            <div class="price-reveal-tags">
              <span>Wajib min. 1 tahun</span>
              <span>Tanpa Deposit (Rp 0)</span>
              <span>Belum termasuk IPL</span>
            </div>
          </div>
        </div>

        <div id="honestGrid" class="honest-grid"></div>

        <div class="calc-grid">
          <div class="panel">
            <span class="label-sm">Pilih Durasi Sewa</span>
            <div id="yearTabs" class="year-tabs"></div>
            <div class="ledger-rows">
              <div class="ledger-row"><span id="rentLabel">Harga Sewa (1 Tahun)</span><strong id="rentVal" class="tabular">Rp 30.000.000</strong></div>
              <div class="ledger-row"><span>Uang Deposit Jaminan</span><strong style="color:var(--primary);">Rp 0 (Tanpa Deposit)</strong></div>
              <div class="ledger-row"><span id="iplLabel">IPL Cluster (1 Tahun, Rp 240 rb/bln)</span><strong id="iplVal" class="tabular">Rp 2.880.000</strong></div>
              <div id="addonSubRow" class="ledger-row" style="display:none;"><span>Tambahan Terpilih</span><strong id="addonSubVal" class="tabular" style="color:var(--primary);">Rp 0</strong></div>
            </div>
            <div style="margin-top:20px;">
              <span class="label-sm">Opsi Tambahan / Add-On (Opsional)</span>
              <div id="addonList" class="addon-list"></div>
            </div>
            <div class="total-box">
              <div>
                <div class="label-sm" style="color:var(--primary);">Total Biaya Sewa, IPL &amp; Tambahan</div>
                <div id="monthlyAvgVal" class="total-sub tabular">Rata-rata per bulan (sudah termasuk IPL Rp 240 rb): Rp 2.740.000 / bln</div>
              </div>
              <div id="grandTotalVal" class="total-val tabular">Rp 32.880.000</div>
            </div>
          </div>

          <div class="panel" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <span class="label-sm">Pilih Pemilik untuk Dihubungi</span>
              <div id="calcContacts" class="contact-pills"></div>
              <div class="wa-preview" id="waPreview"></div>
            </div>
            <div style="margin-top:20px;display:flex;flex-direction:column;gap:10px;">
              <a id="calcWaBtn" href="https://wa.me/6285364646010" target="_blank" rel="noopener noreferrer" class="btn-primary">
                <span data-icon="whatsapp" data-size="18"></span>
                <span>Kirim Rincian &amp; Jadwalkan Survei via WhatsApp</span>
              </a>
              <p style="font-size:12.5px;color:var(--ink-muted);text-align:center;">Terhubung langsung dengan pemilik (tanpa komisi agen maupun biaya tambahan di luar halaman ini).</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section id="faq" class="section">
      <div class="container">
        <div class="section-head">
          <h2 class="section-title serif">Pertanyaan yang sering ditanyakan</h2>
          <p class="section-sub">Ringkasan aturan sewa, perabot yang ditinggal, daya listrik, dan jadwal survei langsung</p>
        </div>
        <div id="faqList"></div>
      </div>
    </section>

    <!-- Kontak Pemilik Langsung -->
    <section id="kontak" class="section section-white">
      <div class="container">
        <div class="section-head">
          <h2 class="section-title serif">Hubungi pemilik langsung tanpa perantara</h2>
          <p class="section-sub">Atur jadwal survei langsung dengan Vany atau Dimas melalui WhatsApp atau telepon</p>
        </div>
        <div id="contactsGrid" class="contacts-grid"></div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <strong style="color:#fff;font-size:16px;">Cluster Izzara Serpong</strong>
          <p style="margin-top:8px;max-width:38ch;">Rumah sewa di Pamulang, Tangerang Selatan. Luas 80 m², full renovasi, semi-furnished, tanpa deposit.</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <strong style="color:#fff;">Navigasi</strong>
          <a href="#hemat">Bandingkan Biaya</a>
          <a href="#suasana-harian">Sehari di Sini</a>
          <a href="#simulasi">Hitung Sewa</a>
          <a href="#lokasi">Lokasi</a>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <strong style="color:#fff;">Kontak Pemilik</strong>
          <span>Vany: 0853-6464-6010</span>
          <span>Dimas: 0812-9464-2321</span>
        </div>
      </div>
      <div style="margin-top:20px;color:#9CA3AF;">Cluster Izzara Serpong, Pamulang</div>
    </div>
  </footer>

  <!-- Mobile Sticky Bottom Bar -->
  <div class="mobile-bar">
    <a id="mobileWaVany" href="https://wa.me/6285364646010" target="_blank" rel="noopener noreferrer" class="btn-primary">
      <span data-icon="whatsapp" data-size="16"></span><span>Chat Vany</span>
    </a>
    <a id="mobileWaDimas" href="https://wa.me/6281294642321" target="_blank" rel="noopener noreferrer" class="btn-ghost">
      <span data-icon="whatsapp" data-size="16"></span><span>Chat Dimas</span>
    </a>
  </div>
  <div id="copyToast" class="toast" role="status" aria-live="polite"></div>

  <!-- Floating Scroll Top & WhatsApp Dock -->
  <div class="floating-dock" aria-label="Aksi cepat">
    <button type="button" id="scrollTopBtn" class="float-btn float-top" data-action="scroll-top" aria-label="Kembali ke atas" title="Kembali ke atas">
      <span data-icon="chevron-down" data-size="20" style="transform:rotate(180deg);display:inline-flex;"></span>
    </button>
    <a id="floatingWaBtn" href="https://wa.me/6285364646010?text=Halo%20Vany%2C%20saya%20tertarik%20sewa%20rumah%20Cluster%20Izzara%20Serpong.%20Boleh%20info%20jadwal%20survei%3F" target="_blank" rel="noopener noreferrer" class="float-btn float-wa" aria-label="Chat WhatsApp Pemilik" title="Chat WhatsApp">
      <span data-icon="whatsapp" data-size="22"></span>
    </a>
  </div>

  <div id="lightbox" class="lightbox" role="dialog" aria-modal="true" aria-label="Galeri foto rumah" aria-hidden="true" data-action="lightbox-backdrop">
    <button type="button" class="lb-close" data-action="lightbox-close" aria-label="Tutup"><span data-icon="x" data-size="22"></span></button>
    <button type="button" class="lb-nav lb-prev" data-action="lightbox-prev" aria-label="Sebelumnya"><span data-icon="chevron-left" data-size="24"></span></button>
    <button type="button" class="lb-nav lb-next" data-action="lightbox-next" aria-label="Berikutnya"><span data-icon="chevron-right" data-size="24"></span></button>
    <img id="lbImg" class="lightbox-img" alt="" />
    <div class="lightbox-bar">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
        <div><strong id="lbTitle" style="font-size:15.5px;"></strong><p id="lbDesc" style="font-size:13px;color:#D1D5DB;margin-top:2px;"></p></div>
        <span id="lbCount" class="tabular" style="font-size:12px;color:#9CA3AF;white-space:nowrap;"></span>
      </div>
      <div id="lbThumbs" class="lightbox-thumbs"></div>
    </div>
  </div>
`,
})
export class App implements AfterViewInit {
  private started = false;
  ngAfterViewInit(): void {
    if (this.started) return;
    this.started = true;
    initKontrakan();
  }
}
