/* ==========================================================================
   Plásticos JR — guías (contenido para SEO y para asesorar a los clientes)
   Las usa scripts/build.mjs para crear /guias/ y una página por guía.
   Las tablas se arman con js/data.js: si cambias medidas o calibres allá,
   las guías se actualizan solas al correr  node scripts/build.mjs
   Para agregar una guía: copia un bloque, cambia el slug y el contenido.
   ========================================================================== */

export function guides({ D, esc }) {
  const cal = p => p.calibres.join(" · ");
  const mils = [["0.8", 20], ["1", 25], ["1.5", 38], ["2", 51], ["2.5", 64], ["3", 76], ["3.5", 89], ["4", 102], ["6", 152]];
  const plastic = D.PRODUCTS.filter(p => !p.calLabel);
  const byGram = D.PRODUCTS.filter(p => p.calLabel);
  const link = (id, text) => { const p = D.product(id); return `<a href="../../${p.slug}/">${esc(text || p.es.name)}</a>`; };

  return [
    /* ------------------------------------------------------------------ */
    {
      slug: "ley-2232-bolsas-plasticas",
      title: "Ley 2232 de 2022: qué bolsas puede seguir usando tu negocio",
      desc: "Qué bolsas plásticas prohíbe la Ley 2232 de 2022 desde el 7 de julio de 2024, cuáles son las excepciones y cómo elegir bolsas que cumplan. Guía práctica para negocios.",
      kicker: "Normativa", icon: "♻", read: 6,
      lead: "Desde el 7 de julio de 2024 Colombia prohíbe varias bolsas plásticas de un solo uso. Te explicamos, en lenguaje sencillo, qué cambió, qué excepciones existen y cómo elegir bolsas que tu negocio pueda seguir entregando.",
      related: ["flexible", "tnt", "alimentos"],
      sections: [
        { h2: "Qué es la Ley 2232 de 2022", html: `<p>Es la ley que establece la reducción gradual de la producción y el consumo de ciertos productos plásticos de un solo uso en Colombia. Define dos etapas: la primera empezó el <b>7 de julio de 2024</b> y la segunda empieza el <b>7 de julio de 2030</b>. La reglamenta, entre otras, la <b>Resolución 0803 de 2024</b> del Ministerio de Ambiente.</p>` },
        { h2: "Bolsas prohibidas desde el 7 de julio de 2024", html: `<p>En la primera etapa salieron del mercado, entre otros productos, estas bolsas plásticas de un solo uso:</p>
<ul>
<li><b>Bolsas de punto de pago</b> usadas para embalar, cargar o transportar paquetes y mercancías, <b>excepto las reutilizables o de uso industrial</b>.</li>
<li><b>Bolsas para embalar periódicos, revistas, publicidad y facturas</b>, y las bolsas de lavandería para ropa lavada.</li>
<li><b>Rollos de bolsas vacías en superficies comerciales</b> para embalar, cargar o transportar mercancías o llevar alimentos a granel, <b>excepto para productos de origen animal crudos</b>.</li>
</ul>
<p>La prohibición cubre su fabricación, comercialización y distribución.</p>` },
        { h2: "Las excepciones que más le sirven a un negocio", html: `<p>La ley y su reglamentación dejan por fuera varios casos. Los más útiles para el comercio son:</p>
<ul>
<li><b>Bolsas reutilizables</b>: diseñadas para usarse muchas veces, como las de ${link("flexible", "manija flexible de calibre alto")}, las ${link("tnt", "ecológicas TNT")} y las ${link("papel", "de papel")}.</li>
<li><b>Bolsas de uso industrial</b> y empaques para manejo de residuos peligrosos.</li>
<li><b>Alimentos de origen animal crudos</b> (carnes, pollo, pescado) y empaques para líquidos, alimentos húmedos o preparados que los requieran por asepsia o inocuidad: ${link("alimentos", "bolsas para alimentos")}.</li>
<li><b>Productos fabricados con 100 % de plástico reciclado posconsumo nacional</b>, con certificación de un organismo acreditado (Resolución 0803 de 2024, NTC 6632:2022).</li>
<li>Usos médicos, farmacéuticos y de higiene, y empaques de productos químicos peligrosos.</li>
</ul>` },
        { h2: "Qué viene en 2030", html: `<p>En la segunda etapa, desde el <b>7 de julio de 2030</b>, entran otros productos, como los recipientes y bolsas para comidas y bebidas para consumo inmediato, para llevar o a domicilio, y algunos empaques de frutas y verduras frescas. Si tu negocio es de comidas o domicilios, conviene planear el cambio con tiempo.</p>` },
        { h2: "Cómo elegir bolsas que cumplan: lista rápida", html: `<ol>
<li><b>¿Entregas la bolsa en la caja para que el cliente lleve su compra?</b> Elige una bolsa reutilizable: manija flexible de calibre alto, TNT o papel.</li>
<li><b>¿Empacas carnes, pollo o pescado crudos, o alimentos húmedos?</b> Usa bolsas para alimentos de grado alimentario.</li>
<li><b>¿Es para bodega, obra, agro o residuos?</b> Las bolsas industriales y de basura tienen su propio uso.</li>
<li><b>¿Te ofrecen bolsas “100 % recicladas”?</b> Pide el certificado del organismo acreditado.</li>
<li><b>¿Tienes dudas sobre tu caso?</b> Consulta a la autoridad ambiental de tu región: CRQ en el Quindío, CARDER en Risaralda, Corpocaldas en Caldas, CVC en el Valle del Cauca y Cortolima en el Tolima.</li>
</ol>
<p>La ley prevé sanciones como multas, decomiso de los productos y cierre del establecimiento, que imponen las autoridades ambientales.</p>` }
      ],
      faqs: [
        { q: "¿Puedo seguir usando bolsas plásticas en mi tienda?", a: "Sí, si son reutilizables, de uso industrial, están dentro de las excepciones (por ejemplo, carnes crudas o alimentos que las requieran por higiene) o son de plástico 100 % reciclado posconsumo certificado. Las bolsas de punto de pago de un solo uso están prohibidas desde el 7 de julio de 2024." },
        { q: "¿Las bolsas de papel y las TNT están permitidas?", a: "Sí. La prohibición se refiere a productos plásticos de un solo uso. Las bolsas de papel y las ecológicas TNT pensadas para muchos usos son alternativas que te recomendamos para el punto de pago." },
        { q: "¿Las bolsas para carne están prohibidas?", a: "No. La ley exceptúa los empaques para productos de origen animal crudos y los que se necesitan por asepsia o inocuidad de los alimentos." }
      ],
      sources: [
        ["Texto de la Ley 2232 de 2022 (normograma)", "https://cancilleria.gov.co/sites/default/files/Normograma/docs/ley_2232_2022.htm"],
        ["Resolución 0803 de 2024, Ministerio de Ambiente (normograma)", "https://cancilleria.gov.co/sites/default/files/Normograma/docs/resolucion_minambienteds_0803_2024.htm"],
        ["Alcaldía de Bogotá: productos de plástico de un solo uso que salen del mercado", "https://bogota.gov.co/mi-ciudad/ambiente/plasticos-de-un-solo-uso-productos-que-salen-del-mercado-en-bogota"]
      ],
      legal: true
    },
    /* ------------------------------------------------------------------ */
    {
      slug: "calibre-de-bolsas-plasticas",
      title: "Calibre de bolsas plásticas: qué es y cuál elegir",
      desc: "Qué significa el calibre de una bolsa plástica, su equivalencia en micras y qué calibre elegir para bolsas camiseta, troqueladas, de manija flexible, para alimentos e industriales.",
      kicker: "Guía técnica", icon: "📐", read: 4,
      lead: "El calibre es el grosor de la película plástica. Elegirlo bien define cuánto peso aguanta tu bolsa, cuántas veces se puede reutilizar y cuánto cuesta. Aquí te explicamos cómo leerlo y cuál conviene a tu negocio.",
      related: ["troquelada", "flexible", "industrial"],
      sections: [
        { h2: "Qué es el calibre", html: `<p>En Colombia el calibre de una bolsa plástica suele expresarse en <b>milésimas de pulgada</b>: una bolsa <b>calibre 2</b> mide unas 2 milésimas de pulgada de grosor, es decir, unas <b>51 micras</b>. A mayor calibre, más resistencia, más reutilización y también más material por bolsa.</p>
<div class="table-wrap"><table class="size-table"><thead><tr><th>Calibre</th><th>Grosor aproximado</th></tr></thead><tbody>${mils.map(([c, um]) => `<tr><td><strong>${c}</strong></td><td>≈ ${um} micras</td></tr>`).join("")}</tbody></table></div>
<p class="hint">Equivalencia: 1 milésima de pulgada = 25,4 micras. Valores redondeados.</p>` },
        { h2: "Calibres que manejamos por tipo de bolsa", html: `<div class="table-wrap"><table class="size-table"><thead><tr><th>Tipo de bolsa</th><th>Calibres</th><th>Recomendado</th></tr></thead><tbody>${plastic.map(p => `<tr><td><strong><a href="../../${p.slug}/">${esc(p.es.name)}</a></strong></td><td>${cal(p)}</td><td>${esc(p.defCal)}</td></tr>`).join("")}</tbody></table></div>
<p>Las bolsas ${byGram.map(p => `<a href="../../${p.slug}/">${esc(p.es.name.toLowerCase())}</a>`).join(" y ")} no se miden en calibre sino en <b>gramaje</b> (gramos por metro cuadrado): ${byGram.map(p => `${cal(p)}`).join(" y ")}, respectivamente.</p>` },
        { h2: "Cómo escoger el calibre correcto", html: `<ul>
<li><b>Peso de lo que llevas:</b> ropa doblada, cosméticos o detalles van bien en calibres medios; calzado, botellas o mercado piden calibres altos.</li>
<li><b>Reutilización:</b> si quieres que tu cliente reutilice la bolsa (y siga mostrando tu marca), sube el calibre o elige manija flexible o TNT.</li>
<li><b>Imagen de marca:</b> una bolsa más gruesa se siente de mejor calidad en la mano.</li>
<li><b>Costo:</b> más calibre significa más material por unidad. Te ayudamos a encontrar el punto justo.</li>
</ul>
<p>¿No sabes cuál elegir? En el <a href="../../?#disena">diseñador</a> viene marcado el calibre recomendado para cada tipo de bolsa, y lo confirmamos contigo en la cotización.</p>` }
      ],
      faqs: [
        { q: "¿Calibre 2 o calibre 3?", a: "Calibre 2 es suficiente para productos livianos como ropa doblada o cosméticos. Calibre 3 aguanta más peso y se reutiliza más; lo recomendamos para bolsas troqueladas de almacén y calzado." },
        { q: "¿El calibre cambia el precio?", a: "Sí. A mayor calibre, más material por bolsa y mayor costo por unidad. También influyen la medida, la impresión y la cantidad." }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      slug: "medidas-de-bolsas-plasticas",
      title: "Medidas de bolsas plásticas: guía en centímetros",
      desc: "Cómo medir una bolsa plástica (ancho × alto) y qué medida elegir según tu producto: tabla de medidas en centímetros de 6×11 a 20×30 cm con usos recomendados.",
      kicker: "Guía de medidas", icon: "📏", read: 3,
      lead: "Elegir la medida correcta evita bolsas que no cierran o que quedan enormes. Aquí tienes cómo medir, nuestra tabla en centímetros y un truco para acertar a la primera.",
      related: ["troquelada", "camiseta", "alimentos"],
      sections: [
        { h2: "Cómo se mide una bolsa", html: `<p>Las medidas se dan como <b>ancho × alto</b>, en centímetros, con la bolsa plana. El ancho es la boca de la bolsa y el alto va de la base hasta la boca. Si la bolsa lleva <b>fuelle</b> (pliegues laterales o de fondo), se indica aparte, porque le da volumen.</p>` },
        { h2: "Tabla de medidas en centímetros", html: `<div class="table-wrap"><table class="size-table"><thead><tr><th>Medida</th><th>En pulgadas</th><th>Ideal para</th><th><span class="sr-only">Probar en el diseñador</span></th></tr></thead><tbody>${D.SIZE_GUIDE.map(s => `<tr><td><strong>${s.w} × ${s.h} cm</strong></td><td>${D.cmToIn(s.w)} × ${D.cmToIn(s.h)}″</td><td>${esc(s.es)}</td><td><a class="link-try" href="../../?w=${s.w}&amp;h=${s.h}#disena">Probar →</a></td></tr>`).join("")}</tbody></table></div>
<p class="hint">Línea estándar de ${D.SIZE_RANGE.minW}×${D.SIZE_RANGE.minH} a ${D.SIZE_RANGE.maxW}×${D.SIZE_RANGE.maxH} cm. Medidas más grandes o con fuelle se cotizan como medida especial.</p>` },
        { h2: "El truco para acertar", html: `<ol>
<li>Mide tu producto más grande (ancho y alto).</li>
<li>Súmale <b>2 a 4 cm</b> al ancho y <b>4 a 6 cm</b> al alto para que entre y cierre con holgura.</li>
<li>Si el producto es grueso (una caja de zapatos, por ejemplo), pide fuelle o sube de medida.</li>
<li>Prueba la medida en el <a href="../../?#disena">diseñador</a>: compara tu bolsa a escala con una hoja carta y un celular.</li>
</ol>` }
      ],
      faqs: [
        { q: "¿Fabrican medidas especiales?", a: "Sí. Si necesitas una bolsa más grande que 20×30 cm o con fuelle, escríbela en el campo de medida especial del diseñador y la cotizamos." },
        { q: "¿Las medidas incluyen la manija?", a: "Depende del tipo de bolsa. En el boceto te indicamos exactamente cómo queda la medida, con la manija incluida o no, para que no haya sorpresas." }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      slug: "como-preparar-tu-logo-para-imprimir-bolsas",
      title: "Cómo preparar tu logo para imprimir bolsas",
      desc: "Qué archivo enviar, cuántas tintas usar y cómo lograr que tu logo se vea bien impreso en bolsas plásticas, de papel o TNT. Consejos prácticos antes de cotizar.",
      kicker: "Diseño e impresión", icon: "🎨", read: 4,
      lead: "Un buen archivo hace la diferencia entre un logo nítido y uno borroso. Estos consejos te ayudan a enviar tu diseño listo para imprimir y a ahorrar tiempo en el boceto.",
      related: ["troquelada", "tnt", "papel"],
      sections: [
        { h2: "Qué archivo enviar", html: `<ul>
<li><b>Ideal: archivo vectorial</b> (AI, PDF, SVG o EPS). Se puede ampliar sin perder calidad y separar por colores.</li>
<li><b>También sirve:</b> PNG o JPG en buena resolución, idealmente con fondo transparente.</li>
<li><b>Evita:</b> capturas de pantalla, fotos del logo impreso o imágenes sacadas de redes sociales.</li>
</ul>
<p>¿No tienes tu logo en buena calidad? Envíanos lo que tengas y te ayudamos a redibujarlo.</p>` },
        { h2: "Tintas: menos es más", html: `<p>Las bolsas se imprimen por <b>tintas planas</b>: cada color de tu diseño es una tinta. Manejamos de <b>1 a 4 tintas</b> según el tipo de bolsa. Un logo a 1 o 2 tintas suele verse más limpio, se produce más rápido y cuesta menos.</p>
<p>Si tu marca tiene colores exactos, dinos el código (por ejemplo, Pantone). Ten en cuenta que el color impreso puede variar un poco respecto a la pantalla y según el color de la bolsa.</p>` },
        { h2: "Contraste con el color de la bolsa", html: `<ul>
<li>Sobre bolsas oscuras (negras, azules, fucsia) funcionan las tintas claras: blanco, amarillo o dorado.</li>
<li>Sobre bolsas claras (blancas, naturales, kraft) funcionan las tintas oscuras: negro, azul, rojo.</li>
<li>Pruébalo en el <a href="../../?#disena">diseñador</a>: sube tu logo, elige el color de la bolsa y la tinta, y mira el resultado al instante.</li>
</ul>` },
        { h2: "Detalles que conviene cuidar", html: `<ul>
<li>Deja tu logo <b>alejado de los bordes</b>, del troquel de la manija y de los sellos.</li>
<li>Evita textos muy pequeños o líneas muy delgadas: en plástico se pueden perder.</li>
<li>Incluye solo lo esencial: logo, nombre, teléfono o redes. Una bolsa limpia se ve más profesional.</li>
<li>Revisa con calma el <b>boceto</b> que te enviamos: no producimos nada sin tu visto bueno.</li>
</ul>` }
      ],
      faqs: [
        { q: "¿Me ayudan con el diseño?", a: "Sí. Adaptamos tu logo para impresión y te enviamos el boceto con la cotización. Si necesitas crear un diseño desde cero, te contamos las opciones." },
        { q: "¿Puedo imprimir por las dos caras?", a: "Sí. En el diseñador puedes elegir impresión a 1 o 2 caras y lo confirmamos en la cotización." }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      slug: "que-bolsa-elegir-para-tu-negocio",
      title: "¿Qué bolsa elegir para tu negocio? Comparativa de tipos",
      desc: "Comparativa de bolsas camiseta, troqueladas, de manija flexible, ecológicas TNT, de papel, en rollo, para alimentos e industriales: usos, ventajas y recomendaciones por tipo de negocio.",
      kicker: "Comparativa", icon: "🛍️", read: 5,
      lead: "Cada negocio necesita una bolsa distinta. Compara los tipos que fabricamos y mira nuestra recomendación según tu sector.",
      related: ["flexible", "troquelada", "tnt"],
      sections: [
        { h2: "Tipos de bolsa, de un vistazo", html: `<div class="table-wrap"><table class="size-table"><thead><tr><th>Tipo</th><th>Ideal para</th><th>Medidas</th><th>Reutilizable</th></tr></thead><tbody>${D.PRODUCTS.map(p => { const a = p.sizes[0], b = p.sizes[p.sizes.length - 1]; return `<tr><td><strong><a href="../../${p.slug}/">${esc(p.es.name)}</a></strong><br><span class="hint">${esc(p.es.short)}</span></td><td>${esc(p.es.uses.slice(0, 2).join(", "))}</td><td>${a[0]}×${a[1]} a ${b[0]}×${b[1]} cm</td><td>${p.reusable ? "Sí" : "—"}</td></tr>`; }).join("")}</tbody></table></div>` },
        { h2: "Nuestra recomendación por sector", html: `<ul>${D.SECTORS.map(s => `<li><b>${esc(s.es)}:</b> ${s.rec.map(id => link(id)).join(", ")}.</li>`).join("")}</ul>` },
        { h2: "Tres preguntas antes de cotizar", html: `<ol>
<li><b>¿Qué vas a empacar y cuánto pesa?</b> Define la medida y el calibre.</li>
<li><b>¿El cliente se la lleva de la caja?</b> Por la <a href="../ley-2232-bolsas-plasticas/">Ley 2232</a>, en el punto de pago conviene una bolsa reutilizable.</li>
<li><b>¿Cuánto quieres que se vea tu marca?</b> Una bolsa que se reutiliza es publicidad que camina por la ciudad.</li>
</ol>` }
      ],
      faqs: [
        { q: "¿Cuál es la bolsa más económica?", a: "Depende de la medida, el calibre, la impresión y la cantidad. Cuéntanos qué necesitas y te cotizamos varias opciones para que compares." }
      ]
    }
  ];
}
