<template>
  <section class="selection-page">
    <div class="container">
      
      <div class="mb-4" data-aos="fade-right">
        <router-link to="/dashboard" class="btn-back">
          <i class="bi bi-arrow-left"></i> Kembali ke Dashboard
        </router-link>
      </div>

      <div class="header-box mb-5" data-aos="fade-down">
        <div class="row align-items-center">
          <div class="col-lg-8">
            <h1 class="display-5 fw-bold text-gradient">Pengembangan Perangkat Lunak & Game</h1>
            <p class="lead text-muted">Akses modul pembelajaran pemrograman dan pengembangan game sesuai tingkatan kelas Anda.</p>
          </div>
          <div class="col-lg-4 text-lg-end d-none d-lg-block">
             <i class="bi bi-code-slash display-1 text-primary-soft"></i>
          </div>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-lg-4" data-aos="fade-up" data-aos-delay="100">
          <router-link to="/pplg10" class="class-card-new">
            <div class="class-number">10</div>
            <div class="class-content">
              <div class="icon-circle">
                <img src="../../assets/class10.png" alt="X">
              </div>
              <h3>Kelas X</h3>
              <p>Logika Pemrograman & Dasar-dasar Perangkat Lunak</p>
              <span class="explore-text">Lihat Modul <i class="bi bi-chevron-right"></i></span>
            </div>
          </router-link>
        </div>

        <div class="col-lg-4" data-aos="fade-up" data-aos-delay="200">
          <router-link to="/pplg11" class="class-card-new active">
            <div class="class-number">11</div>
            <div class="class-content">
              <div class="icon-circle">
                <img src="../../assets/class11.png" alt="XI">
              </div>
              <h3>Kelas XI</h3>
              <p>Pemrograman Berorientasi Objek & Mobile Development</p>
              <span class="explore-text">Lihat Modul <i class="bi bi-chevron-right"></i></span>
            </div>
          </router-link>
        </div>

        <div class="col-lg-4" data-aos="fade-up" data-aos-delay="300">
          <router-link to="/pplg12" class="class-card-new">
            <div class="class-number">12</div>
            <div class="class-content">
              <div class="icon-circle">
                <img src="../../assets/class12.png" alt="XII">
              </div>
              <h3>Kelas XII</h3>
              <p>Produk Kreatif, Kewirausahaan & Game Development</p>
              <span class="explore-text">Lihat Modul <i class="bi bi-chevron-right"></i></span>
            </div>
          </router-link>
        </div>
      </div>

    </div>
  </section>
</template>

<style src="../../assets/main.css"></style>