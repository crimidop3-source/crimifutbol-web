/* Configuración del catálogo. Añade juegos y cambia portadas/videos aquí.
   youtube: URL de YouTube (normal, Shorts o youtu.be) o ID de 11 caracteres.
   preview: opcional, ruta de un MP4 corto sin sonido para el hover.
   cover: imagen vertical recomendada 1080x1920. GIF/WebP animado también funciona.
   published: false oculta un juego. No es necesario modificar el HTML. */
window.GOLUP_CATALOGO = {
  categories: ["Competencia", "Aventura"],
  games: [
    { id: "f1", name: "Rey por puntos", category: "Competencia", cover: "assets/golup/f1.webp", youtube: "https://youtu.be/AwnV2ccF7cE", preview: "", published: true },
    { id: "f2", name: "Rey de la tabla", category: "Competencia", cover: "assets/golup/f2.webp", youtube: "https://youtu.be/AwnV2ccF7cE", preview: "", published: true },
    { id: "f3", name: "Supervivencia", category: "Competencia", cover: "assets/golup/f3.webp", youtube: "https://youtu.be/DAzOagvXdpg", preview: "", published: true },
    { id: "f5", name: "Torneo de llaves", category: "Competencia", cover: "assets/golup/f5.webp", youtube: "https://youtu.be/xpWvnSmFgug", preview: "", published: true }
  ],
  // No se publican valores sin confirmar. Ejemplo: { name: "GOLUP", amount: "$30 USD", period: "/ mes", detail: "Licencia ..." }
  prices: []
};
