document.addEventListener('DOMContentLoaded', () => {
  const scene = document.querySelector('a-scene');

  // =====================================================
  // ROOM 1 - LORONG POSTER ACAK
  // =====================================================
  const leftWall  = document.querySelector('#random-wall-left');
  const rightWall = document.querySelector('#random-wall-right');

  const onepiecePosters = [
    'assets/posters/onepiece/onepiece1.jpg', 'assets/posters/onepiece/onepiece2.jpg',
    'assets/posters/onepiece/onepiece3.jpg', 'assets/posters/onepiece/onepiece4.jpg',
    'assets/posters/onepiece/onepiece5.jpg'
  ];
  const bleachPosters = [
    'assets/posters/bleach/bleach1.jpg', 'assets/posters/bleach/bleach2.jpg',
    'assets/posters/bleach/bleach3.jpg', 'assets/posters/bleach/bleach4.jpg',
    'assets/posters/bleach/bleach5.jpg'
  ];
  const narutoPosters = [
    'assets/posters/naruto/naruto1.jpg', 'assets/posters/naruto/naruto2.jpg',
    'assets/posters/naruto/naruto3.jpg', 'assets/posters/naruto/naruto4.jpg',
    'assets/posters/naruto/naruto5.jpg', 'assets/posters/naruto/naruto6.jpg'
  ];

  const zPositionsRoom1 = [-16, -11.5, -7, -2.5, 2.5, 7, 11.5, 16];

  if (leftWall) {
    zPositionsRoom1.forEach((z, i) => {
      const src = i < 5 ? onepiecePosters[i] : narutoPosters[Math.min(i - 5, 5)];
      const title = i < 5 ? `ONE PIECE #${i+1}` : `NARUTO #${i-4}`;
      createWallPoster(leftWall, { x: -z, y: 0.5, z: 0.01 }, src, title, '#d4af37');
    });
  }

  if (rightWall) {
    zPositionsRoom1.forEach((z, i) => {
      const src = i < 5 ? bleachPosters[i] : narutoPosters[Math.min(i - 1, 5)];
      const title = i < 5 ? `BLEACH #${i+1}` : `NARUTO #${i}`;
      createWallPoster(rightWall, { x: z, y: 0.5, z: -0.01 }, src, title, '#d4af37');
    });
  }

  function createWallPoster(parent, pos, src, labelText, frameColor) {
    if (!parent) return;
    const anchor = document.createElement('a-entity');
    anchor.setAttribute('position', pos);

    // BINGKAI EMAS DIPERBESAR 
    const frame = document.createElement('a-plane');
    frame.setAttribute('width', '2.2');
    frame.setAttribute('height', '3.2');
    frame.setAttribute('color', frameColor);
    frame.setAttribute('material', 'roughness: 0.3; metalness: 0.8;');
    frame.setAttribute('shadow', 'cast: true;');
    anchor.appendChild(frame);

    // GAMBAR POSTER DIPERBESAR 
    const img = document.createElement('a-image');
    img.setAttribute('src', src);
    img.setAttribute('width', '2.0');
    img.setAttribute('height', '3.0');
    img.setAttribute('position', '0 0 0.01');
    anchor.appendChild(img);

    // EFEK KACA DIPERBESAR
    const glass = document.createElement('a-plane');
    glass.setAttribute('width', '2.0');
    glass.setAttribute('height', '3.0');
    glass.setAttribute('position', '0 0 0.02');
    glass.setAttribute('material', 'color: #ffffff; opacity: 0.08; roughness: 0.02; metalness: 0.95; transparent: true;');
    anchor.appendChild(glass);

    parent.appendChild(anchor);
  }
});