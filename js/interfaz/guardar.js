import { renderer, scene, camera } from '../escena/escena.js';

// Descarga una imagen PNG del ramo.
export function guardarImagen() {
  renderer.render(scene, camera);
  renderer.domElement.toBlob(blob => {
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: 'flores.png' });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
}
