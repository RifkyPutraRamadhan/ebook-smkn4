<template>
  <div class="dashboard-wrapper container mt-5 pt-5">
    <div class="text-center mb-5" data-aos="fade-down">
      <h2 class="display-5 fw-bold mt-2">Pilih Kompetensi Keahlian</h2>
      <p class="text-muted mx-auto" style="max-width: 600px;">
        Temukan referensi E-book berkualitas sesuai dengan bidang keahlian Anda
      </p>
      <div class="title-line-modern"></div>
    </div>

    <div class="row g-4 mb-5 justify-content-center">
      <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="100">
        <router-link to="/tjkt" class="jurusan-card-link">
          <div class="jurusan-card">
            <div class="jurusan-image b-tjkt"></div>
            <div class="jurusan-overlay">
              <div class="jurusan-header">
                <span class="abbr">TJKT</span>
                <h4 class="full-name">Teknik Jaringan Komputer & Telekomunikasi</h4>
              </div>
              <div class="btn-select-dummy">
                Pilih Opsi <i class="bi bi-arrow-right"></i>
              </div>
            </div>
          </div>
        </router-link>
      </div>

      <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="200">
        <router-link to="/tbsm" class="jurusan-card-link">
          <div class="jurusan-card">
            <div class="jurusan-image b-tbsm"></div>
            <div class="jurusan-overlay">
              <div class="jurusan-header">
                <span class="abbr">TBSM</span>
                <h4 class="full-name">Teknik & Bisnis Sepeda Motor</h4>
              </div>
              <div class="btn-select-dummy">
                Pilih Opsi <i class="bi bi-arrow-right"></i>
              </div>
            </div>
          </div>
        </router-link>
      </div>

      <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="300">
        <router-link to="/pplg" class="jurusan-card-link">
          <div class="jurusan-card">
            <div class="jurusan-image b-rpl"></div>
            <div class="jurusan-overlay">
              <div class="jurusan-header">
                <span class="abbr">PPLG</span>
                <h4 class="full-name">Pengembangan Perangkat Lunak & Game</h4>
              </div>
              <div class="btn-select-dummy">
                Pilih Opsi <i class="bi bi-arrow-right"></i>
              </div>
            </div>
          </div>
        </router-link>
      </div>

      <div class="col-md-6 col-lg-6" data-aos="fade-up" data-aos-delay="400">
        <router-link to="/dkv" class="jurusan-card-link">
          <div class="jurusan-card">
            <div class="jurusan-image b-dkv"></div>
            <div class="jurusan-overlay">
              <div class="jurusan-header">
                <span class="abbr">DKV</span>
                <h4 class="full-name">Desain Komunikasi Visual</h4>
              </div>
              <div class="btn-select-dummy">
                Pilih Opsi <i class="bi bi-arrow-right"></i>
              </div>
            </div>
          </div>
        </router-link>
      </div>

      <div class="col-md-6 col-lg-6" data-aos="fade-up" data-aos-delay="500">
        <router-link to="/toi" class="jurusan-card-link">
          <div class="jurusan-card">
            <div class="jurusan-image b-toi"></div>
            <div class="jurusan-overlay">
              <div class="jurusan-header">
                <span class="abbr">TOI</span>
                <h4 class="full-name">Teknik Otomasi Industri</h4>
              </div>
              <div class="btn-select-dummy">
                Pilih Opsi <i class="bi bi-arrow-right"></i>
              </div>
            </div>
          </div>
        </router-link>
      </div>
    </div>
  </div>
</template>