// js/shooter.js

AFRAME.registerComponent('ball-shooter', {
  init: function () {
    this._shoot = this.shoot.bind(this);
    document.addEventListener('mousedown', this._shoot);
  },
  remove: function () {
    document.removeEventListener('mousedown', this._shoot);
  },
  shoot: function (evt) {
    if (evt.button !== 0) return;

    const isLocked = document.pointerLockElement !== null;
    if (!isLocked) return;

    const worldPos = new THREE.Vector3();
    const worldDir = new THREE.Vector3();

    this.el.object3D.getWorldPosition(worldPos);

    const threeCam = this.el.sceneEl.camera;
    if (threeCam) {
        threeCam.getWorldDirection(worldDir);
    }

    const speed = 25; 

    // BOLA BERWARNA BIRU TUA GELAP DENGAN GLOW
    const ballColor = '#001a66'; 
    const glowColor = '#0033cc';

    const ball = document.createElement('a-sphere');
    ball.setAttribute('radius', '0.15');
    ball.setAttribute('material', `color: ${ballColor}; roughness: 0.1; metalness: 0.8; emissive: ${glowColor}; emissiveIntensity: 0.6;`);
    ball.setAttribute('shadow', 'cast: true');
    
    const spawnX = worldPos.x + (worldDir.x * 1.2);
    const spawnY = worldPos.y + (worldDir.y * 1.2);
    const spawnZ = worldPos.z + (worldDir.z * 1.2);
    ball.setAttribute('position', `${spawnX} ${spawnY} ${spawnZ}`);
    
    ball.setAttribute('ball-projectile', {
      vx: worldDir.x * speed,
      vy: worldDir.y * speed,
      vz: worldDir.z * speed
    });

    document.querySelector('a-scene').appendChild(ball);

    // Efek kelap-kelip (flash) sudah dihapus secara total dari sini
  }
});

AFRAME.registerComponent('ball-projectile', {
  schema: {
    vx: { type: 'number', default: 0 },
    vy: { type: 'number', default: 0 },
    vz: { type: 'number', default: 0 }
  },
  init: function () {
    this.age = 0;
    this.vyNow = this.data.vy;
    this.vxNow = this.data.vx;
    this.vzNow = this.data.vz;
    this.bounces = 0;
    this.gravity = -14;
    this.stopped = false;
  },
  tick: function (t, dt) {
    if (!dt || this.stopped) return;
    const dtSec = Math.min(dt / 1000, 0.05);
    this.age += dtSec;

    if (this.age > 8 || this.bounces > 7) {
      if (this.el.parentNode) this.el.parentNode.removeChild(this.el);
      return;
    }

    this.vyNow += this.gravity * dtSec;

    const pos = this.el.object3D.position;
    pos.x += this.vxNow * dtSec;
    pos.y += this.vyNow * dtSec;
    pos.z += this.vzNow * dtSec;

    // PANTULAN LANTAI
    if (pos.y <= 0.15) {
      pos.y = 0.15;
      this.vyNow = -this.vyNow * 0.55; 
      this.vxNow *= 0.8; 
      this.vzNow *= 0.8; 
      this.bounces++;

      if (Math.abs(this.vyNow) < 0.5 && Math.abs(this.vxNow) < 0.5 && Math.abs(this.vzNow) < 0.5) {
        this.stopped = true;
        this.vyNow = 0; this.vxNow = 0; this.vzNow = 0;
        setTimeout(() => {
          if (this.el && this.el.parentNode) this.el.parentNode.removeChild(this.el);
        }, 1500);
      }
    }

    const bounceForce = -0.65; 

    // DETEKSI RUANGAN (RUANG 1 atau RUANG 2)
    if (pos.z > -30) {
        // --- BERADA DI RUANGAN 1 ---
        // Tembok Kiri Kanan
        if (pos.x < -19) { pos.x = -19; this.vxNow *= bounceForce; this.bounces++; }
        if (pos.x > 19) { pos.x = 19; this.vxNow *= bounceForce; this.bounces++; }
        
        // Tembok Depan (Main Exit) & Belakang (Naruto)
        if (pos.z > 19) { pos.z = 19; this.vzNow *= bounceForce; this.bounces++; }
        if (pos.z < -19) { pos.z = -19; this.vzNow *= bounceForce; this.bounces++; } 

        // Partisi Hijau
        if (pos.z < -3.8 && pos.z > -20.2) {
            if (pos.x > -7.4 && pos.x < -6.6) {
                this.vxNow *= bounceForce;
                pos.x = (pos.x < -7) ? -7.4 : -6.6;
                this.bounces++;
            }
            if (pos.x > 6.6 && pos.x < 7.4) {
                this.vxNow *= bounceForce;
                pos.x = (pos.x < 7) ? 6.6 : 7.4;
                this.bounces++;
            }
        }
    } else {
        // --- BERADA DI RUANGAN 2 ---
        if (pos.x < -19) { pos.x = -19; this.vxNow *= bounceForce; this.bounces++; }
        if (pos.x > 19) { pos.x = 19; this.vxNow *= bounceForce; this.bounces++; }
        
        // Tembok Depan (Pintu balik ke R1) & Belakang (My Hero Academia)
        if (pos.z > -41) { pos.z = -41; this.vzNow *= bounceForce; this.bounces++; }
        if (pos.z < -79) { pos.z = -79; this.vzNow *= bounceForce; this.bounces++; }
    }
  }
});