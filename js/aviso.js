// Script clásico: se ejecuta aunque los módulos no carguen y avisa en pantalla.
const porArchivo = location.protocol === 'file:';

function avisar() {
  if (window.listo) return;
  const aviso = document.getElementById('aviso');
  if (porArchivo) {
    aviso.textContent = 'Abre el proyecto con iniciar.bat o con Live Server. Con doble clic en index.html no funciona.';
  }
  aviso.style.display = 'grid';
}

addEventListener('error', avisar, true);
setTimeout(avisar, porArchivo ? 1500 : 12000);
