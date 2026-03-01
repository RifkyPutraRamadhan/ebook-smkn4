<template>
  <div class="home-wrapper">
    <section id="hero" class="hero-section d-flex align-items-center">
      <div class="container">
        <div class="row hero-grid">
          <div class="col-lg-6 d-flex flex-column justify-content-center hero-text-block">
            <span class="badge-new" data-aos="fade-down">Perpustakaan Digital</span>
            <h1 data-aos="fade-up">
              Selamat Datang di Website Resmi E-book<br>
              <span class="gradient-text">SMK NEGERI 4 TASIKMALAYA</span>
            </h1>
            <p data-aos="fade-up" data-aos-delay="400">
              Kami menawarkan solusi Digital untuk mengefektifkan dan mengefisienkan media pembelajaran di era modern.
            </p>
            <div class="hero-actions" data-aos="fade-up" data-aos-delay="600">
              <router-link to="/dashboard" class="btn btn-primary-new">
                Mulai Sekarang <i class="bi bi-arrow-right"></i>
              </router-link>
            </div>
          </div>
          <div class="col-lg-6 hero-img mb-5 image-stack" data-aos="zoom-out" data-aos-delay="200">
            <img src="../assets/background.jpg" class="img-fluid img-main" alt="Hero Background">
            <div class="floating-card card-1">Modern</div>
            <div class="floating-card card-2">Efisien</div>
          </div>
        </div>
      </div>
    </section>

    <section class="feature-section container">
      <div class="section-title" data-aos="fade-up">
        <h3>Manfaat menggunakan E-book</h3>
        <div class="title-line"></div>
      </div>

      <div class="row">
        <div class="col-xl-4 text-center" data-aos="fade-right" data-aos-delay="100">
          <img src="../assets/features-3.png" class="img-fluid p-4" alt="Features">
        </div>
        <div class="col-xl-8">
          <div class="row gy-4">
            <div class="col-md-6 icon-box" data-aos="fade-up" data-aos-delay="100">
              <div class="f-card">
                <div class="f-icon color-1"><i class="bi bi-shield-check"></i></div>
                <h4>Anti Rusak</h4>
                <p>Tanpa bentuk fisik, Anda tidak perlu khawatir buku kotor, tertekuk, atau sobek.</p>
              </div>
            </div>
            <div class="col-md-6 icon-box" data-aos="fade-up" data-aos-delay="200">
              <div class="f-card">
                <div class="f-icon color-2"><i class="bi bi-phone"></i></div>
                <h4>Mudah Dibawa</h4>
                <p>Buku kini dalam genggaman, memungkinkan membawa ribuan koleksi dalam satu perangkat.</p>
              </div>
            </div>
            <div class="col-md-6 icon-box" data-aos="fade-up" data-aos-delay="300">
              <div class="f-card">
                <div class="f-icon color-3"><i class="bi bi-sliders"></i></div>
                <h4>Atur Kenyamanan</h4>
                <p>Sesuaikan pencahayaan dan ukuran teks sesuai preferensi penglihatan Anda.</p>
              </div>
            </div>
            <div class="col-md-6 icon-box" data-aos="fade-up" data-aos-delay="400">
              <div class="f-card">
                <div class="f-icon color-4"><i class="bi bi-bookmark-star"></i></div>
                <h4>Mudah Ditandai</h4>
                <p>Fitur bookmark memudahkan Anda kembali ke halaman terakhir yang dibaca.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
</script>

<style src="../assets/main.css"></style>