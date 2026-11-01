# Pendientes antes de lanzar

## Datos del negocio (hoy son temporales o ficticios)
- [ ] **WhatsApp real** → `js/config.js` (`whatsapp` y `whatsappDisplay`). Hoy: +57 300 000 0000.
- [ ] **Correo real** → `js/config.js` (`email`). Hoy: ventas@plasticosjr.com.
- [ ] **Formulario con archivo adjunto**: con el correo real, poner `formEndpoint: "https://formsubmit.co/CORREO"` y hacer un envío de prueba para activarlo.
- [ ] **Dominio** plasticosjr (.com / .co): `siteUrl` + archivo `CNAME` + DNS (ver README).
- [ ] Dirección o punto de despacho, razón social y NIT → `politicas.html` (se genera desde `scripts/build.mjs`, campos entre [corchetes]).
- [ ] Horario real → `js/config.js`.
- [ ] Redes sociales (Instagram, Facebook, TikTok) → `js/config.js` (`social`).

## ⚠️ Revisar con un asesor: catálogo y Ley 2232 de 2022
Según el texto de la ley (art. 5), desde el 7 de julio de 2024 están prohibidas, entre otras:
las **bolsas de punto de pago de un solo uso** (excepto reutilizables o de uso industrial) y los
**rollos de bolsas vacías en superficies comerciales** para mercancías o alimentos a granel
(excepto productos de origen animal crudos). También se exceptúan los productos de plástico
**100 % reciclado posconsumo certificado** (Res. 0803 de 2024, NTC 6632:2022).
- [x] Corregido en el sitio: ya no se presentan los rollos para fruver y granos como permitidos; las
  bolsas para alimentos se orientan a carnes, pollo, pescado y alimentos que lo requieran por higiene.
- [ ] Confirmar qué líneas son **reutilizables** (calibre alto) o tienen **certificado de reciclado**:
  bolsa camiseta, troquelada y en rollo con dispensador se entregan en caja.
- [ ] Decidir si se mantienen las fotos de rollos en fruver (`fotos/fruver-mano`, `fotos/fruver-rollo`).

## Para confirmar con producción
- [x] **Unidades**: confirmado en **centímetros**. Línea estándar 6×11 a 20×30 cm; lo demás se cotiza como "medida especial".
- [ ] Confirmar las medidas de cada tipo (`sizes` en `js/data.js`), sobre todo TNT, papel e industriales (bolsas de basura suelen ser más grandes).
- [ ] **Pedidos mínimos** de referencia por tipo (`min` en `js/data.js`): 1.000 plásticas, 200 TNT, 300 papel.
- [ ] **Tiempos**: producción 8–15 días hábiles; entrega por zonas (`ZONES` y `PRODUCTION` en `js/data.js`).
- [ ] Calibres, gramajes y colores disponibles por tipo de bolsa.
- [ ] Formas de pago y condiciones (anticipo / contra entrega).
- [ ] ¿Venden también bolsas de papel y TNT? (están en el catálogo porque aparecen en las fotos).
- [ ] ¿El boceto es gratis? (el inicio dice "Boceto gratis · lo apruebas antes de producir").

## Mejoras sugeridas
- [ ] Lista de precios → activar precio estimado al instante en el diseñador.
- [ ] Fotos propias de producción y de clientes (con su permiso) para la galería.
- [ ] Logo oficial en vector para reemplazar el monograma "JR" provisional.
- [ ] Reseñas reales de Google cuando existan (no se publicaron testimonios inventados).
- [ ] Google Business Profile + Search Console (código en `searchConsole` de `js/config.js`) + enviar `sitemap.xml`.
- [ ] Google Analytics 4 y/o píxel de Meta → `analytics` en `js/config.js` (aparece el aviso de cookies).
- [ ] Medir en PageSpeed Insights cuando esté el dominio (con github.io el aviso de `robots.txt` es normal:
  Google lo busca en la raíz de droko1982.github.io, que no es de este sitio).
- [ ] Más guías (ej.: bolsas para restaurantes y domicilios antes de 2030, cómo calcular cuántas bolsas pedir).
