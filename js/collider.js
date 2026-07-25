AFRAME.registerComponent('wall-collider', {
  init: function () {
    this.lastPosition = new THREE.Vector3();
  },
  tick: function () {
    var pos = this.el.object3D.position;
    
    // 1. BATAS LUAR 40x40 METER
    var limit = 19.2; 
    if (pos.x < -limit) pos.x = -limit;
    if (pos.x > limit) pos.x = limit;
    if (pos.z < -limit) pos.z = -limit;
    if (pos.z > limit) pos.z = limit;

    // 2. DETEKSI PARTISI HIJAU (HANYA DI RUANG 1 / GALERI.HTML)
    if (document.querySelector('#naruto-screen')) {
        // Partisi memanjang ke belakang mulai dari Z = -3.5
        if (pos.z < -3.5) {
            
            // ================= PARTISI KIRI (X = -7) =================
            // Memberi area membal dari -7.6 sampai -6.4
            if (pos.x > -7.6 && pos.x < -6.4) {
                // Jika sebelumnya ada di kiri dinding, tahan di kiri
                if (this.lastPosition.x <= -7.6) {
                    pos.x = -7.6;
                } 
                // Jika sebelumnya ada di kanan dinding, tahan di kanan
                else if (this.lastPosition.x >= -6.4) {
                    pos.x = -6.4;
                } 
                // Jika spawn di dalam dinding (bug), lempar ke arah terdekat
                else {
                    pos.x = (pos.x < -7) ? -7.6 : -6.4;
                }
            }

            // ================= PARTISI KANAN (X = 7) =================
            // Memberi area membal dari 6.4 sampai 7.6
            if (pos.x > 6.4 && pos.x < 7.6) {
                if (this.lastPosition.x <= 6.4) {
                    pos.x = 6.4;
                } 
                else if (this.lastPosition.x >= 7.6) {
                    pos.x = 7.6;
                } 
                else {
                    pos.x = (pos.x < 7) ? 6.4 : 7.6;
                }
            }
        }
    }

    // Selalu simpan posisi aman terakhir
    this.lastPosition.copy(pos);
  }
});