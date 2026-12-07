/*
 * Ellas Juegan · Historia de la Liga MX Femenil
 * El Mauri en la Red ⚽💻
 * Datos actualizados al 6 de diciembre de 2026.
 */
(function () {
  "use strict";

  var $ = function (sel) { return document.querySelector(sel); };
  var reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- escudos ---------------- */
  var ESCUDOS = {
    "Tigres": "escudos/tigres.png",
    "Monterrey": "escudos/monterrey.png",
    "América": "escudos/america.png",
    "Chivas": "escudos/chivas.png",
    "Pachuca": "escudos/pachuca.png",
    "Pumas": "escudos/pumas.png"
  };
  function escudo(club, clase) {
    if (!ESCUDOS[club]) return "";
    return '<img class="' + (clase || "") + '" src="' + ESCUDOS[club] + '" alt="" loading="lazy" onerror="this.remove()">';
  }

  /* ---------------- datos ---------------- */
  // [torneo, campeona, subcampeona, ida, vuelta, nota]
  // Marcadores desde el punto de vista de la campeona.
  var FINALES = [
    ["Apertura 2017", "Chivas", "Pachuca", "0-2", "3-0", ""],
    ["Clausura 2018", "Tigres", "Monterrey", "2-2", "2-2", "4-2 en penales"],
    ["Apertura 2018", "América", "Tigres", "2-2", "1-1", "3-1 en penales"],
    ["Clausura 2019", "Tigres", "Monterrey", "1-1", "2-1", ""],
    ["Apertura 2019", "Monterrey", "Tigres", "1-1", "1-0", ""],
    ["Clausura 2020", null, null, null, null, "Cancelado por la pandemia"],
    ["Guardianes 2020", "Tigres", "Monterrey", "1-0", "0-1", "3-2 en penales"],
    ["Guardianes 2021", "Tigres", "Chivas", "2-1", "5-3", ""],
    ["Apertura 2021", "Monterrey", "Tigres", "2-2", "0-0", "3-1 en penales"],
    ["Clausura 2022", "Chivas", "Pachuca", "4-2", "0-1", ""],
    ["Apertura 2022", "Tigres", "América", "1-0", "2-0", ""],
    ["Clausura 2023", "América", "Pachuca", "2-1", "2-1", ""],
    ["Apertura 2023", "Tigres", "América", "3-0", "0-0", ""],
    ["Clausura 2024", "Monterrey", "América", "0-1", "2-1", "4-3 en penales"],
    ["Apertura 2024", "Monterrey", "Tigres", "0-1", "3-2", "4-3 en penales"],
    ["Clausura 2025", "Pachuca", "América", "3-0", "0-2", ""],
    ["Apertura 2025", "Tigres", "América", "3-3", "1-0", ""],
    ["Clausura 2026", "América", "Monterrey", "0-1", "3-0", ""]
  ];

  var HITOS = [
    { anio: "2016", fecha: "5 de diciembre", emoji: "📣", foto: "fotos/liga-presentacion.jpg", alt: "Jugadoras de todos los equipos junto al logo de la Liga MX Femenil", titulo: "Nace la idea", texto: "En la asamblea de dueños de la Liga MX se anuncia que habrá una liga femenil profesional." },
    { anio: "2017", fecha: "3 al 6 de mayo", emoji: "🧪", foto: "fotos/pachuca-copamx-2017.jpg", alt: "Pachuca festeja con el trofeo de la Copa MX Femenil 2017", titulo: "La prueba: Copa MX Femenil", texto: "Un torneo de arranque para medir el terreno. Pachuca le gana la final 9-1 a Tijuana." },
    { anio: "2017", fecha: "28 de julio", emoji: "⚽", foto: "fotos/arranque-2017.jpg", alt: "Jugada entre Pachuca y Pumas en los primeros torneos de la liga", titulo: "¡Arranca la liga!", texto: "Se juegan los primeros partidos del Apertura 2017. Muchos dudaban que fuera a durar." },
    { anio: "2017", fecha: "Noviembre", emoji: "🐐", foto: "fotos/chivas-2017.jpg", alt: "Chivas levanta el trofeo del Apertura 2017", titulo: "Chivas, la primera campeona", texto: "Remonta un 0-2 ante Pachuca y gana 3-2 global. Casi 30 mil personas en cada partido de la final.", destacado: true },
    { anio: "2018", fecha: "Clausura 2018", emoji: "🏟️", foto: "fotos/bbva-clasico.jpg", alt: "Tigres y Rayadas formadas antes de un Clásico Regio en el Estadio BBVA", titulo: "51,211 en el BBVA", texto: "El Clásico Regio de la final llena el estadio de Monterrey: récord de la liga en ese momento." },
    { anio: "2020", fecha: "Clausura 2020", emoji: "⏸️", foto: "fotos/rayadas-america.jpg", alt: "Rayadas contra América en un estadio casi vacío", titulo: "La pandemia detiene todo", texto: "El torneo se cancela sin campeona. Es el único sin título en la historia." },
    { anio: "2022", fecha: "2022-23", emoji: "🌱", foto: "fotos/jugadoras-2022.jpg", alt: "Ilustración con jugadoras de Chivas, América, Tigres y Pumas", titulo: "Crecer desde abajo", texto: "Nace la liga juvenil y los equipos ya pueden tener 4 extranjeras." },
    { anio: "2023", fecha: "Clausura 2023", emoji: "🔥", foto: "fotos/azteca-final.jpg", alt: "Estadio Azteca lleno con fuegos artificiales antes de una final femenil", titulo: "58,156 en el Azteca", texto: "La final América vs Pachuca rompe el récord de asistencia de la liga.", destacado: true },
    { anio: "2025", fecha: "Clausura 2025", emoji: '<img class="copita" src="trofeo-mini.png" alt="" width="32" height="64">', foto: "fotos/pachuca-2025.jpg", alt: "Pachuca levanta el trofeo de campeonas del Clausura 2025", titulo: "Pachuca, por fin", texto: "Después de tres finales perdidas, las Tuzas ganan su primera estrella." },
    { anio: "2025", fecha: "Agosto", emoji: "✈️", foto: "fotos/ovalle-orlando.jpg", alt: "Lizbeth Ovalle con la playera del Orlando Pride", titulo: "Venta récord", texto: "Lizbeth Ovalle se va al Orlando Pride de Estados Unidos en cerca de 1.5 millones de dólares." },
    { anio: "2026", fecha: "Mayo", emoji: "🌎", foto: "fotos/america-concacaf.jpg", alt: "Las jugadoras del América festejan con el trofeo de la CONCACAF", titulo: "Primer título internacional", texto: "América gana la Copa de Campeones de la CONCACAF ante el Washington Spirit. Es la primera vez para un club mexicano.", destacado: true },
    { anio: "2026", fecha: "Julio", emoji: "✨", foto: "fotos/liga-femenil-logo.jpg", alt: "Nuevo logo de la Liga Femenil BBVA sobre fondo verde lima", titulo: "Ahora es la Liga Femenil", texto: "Cambia de nombre, crece a 18 equipos y Atlante debuta." },
    { anio: "2026", fecha: "26 de octubre", emoji: "👑", foto: "fotos/charlyn-gala.jpg", alt: "Charlyn Corral recibe el Trofeo Gerd Müller en la gala del Balón de Oro", titulo: "Charlyn, Delantera del Año", texto: "Gana el Trofeo Gerd Müller como Delantera del Año en la gala del Balón de Oro. Es la primera mexicana premiada ahí.", destacado: true }
  ];

  var CIEN = [
    ["Katty Martínez", "katty-martinez"], ["Lizbeth Ovalle", "lizbeth-ovalle"], ["Desirée Monsiváis", "desiree-monsivais"],
    ["Alison González", "alison-gonzalez"], ["Daniela Espinosa", "daniela-espinosa"], ["Stephany Mayor", "stephany-mayor"],
    ["Christina Burkenroad", "christina-burkenroad"], ["Viridiana Salazar", "viridiana-salazar"]
  ];

  var RECORDS = [
    { ico: "🏟️", num: "58,156", titulo: "Asistencia récord", texto: "Final del Clausura 2023 en el Estadio Azteca: América vs Pachuca." },
    { ico: "🥇", num: "5", titulo: "Títulos de goleo", texto: "Charlyn Corral: Clausura 2023, Clausura 2024, Apertura 2024, Clausura 2025 y Apertura 2025. Nadie tiene más." },
    { ico: "🐯", num: "7", titulo: "Estrellas de Tigres", texto: "El club más ganador de la liga, con 11 finales jugadas." },
    { ico: "💸", num: "US$1.5 M", titulo: "Venta más cara", texto: "Lizbeth Ovalle al Orlando Pride (agosto de 2025)." },
    { ico: "🌎", num: "1.º", titulo: "Título de la CONCACAF", texto: "América, campeona de la Copa de Campeones femenil en mayo de 2026." },
    { ico: "🎯", num: "9-1", titulo: "La goleada fundadora", texto: "Pachuca a Tijuana en la final de la Copa MX Femenil de 2017, antes de que arrancara la liga." }
  ];

  var PREGUNTAS = [
    { q: "¿Quién fue la primera campeona de la liga, en el Apertura 2017?", ops: ["Tigres", "Chivas", "Pachuca"], ok: 1, fb: "Chivas remontó un 0-2 ante Pachuca y ganó 3-2 en el global." },
    { q: "¿Qué club tiene más títulos?", ops: ["Monterrey", "América", "Tigres"], ok: 2, fb: "Tigres tiene 7 estrellas, casi el doble que cualquier otro club." },
    { q: "¿Cuántos títulos de goleo tiene Charlyn Corral?", ops: ["3", "5", "7"], ok: 1, fb: "Cinco, más que cualquier jugadora en la historia de la liga." },
    { q: "¿Qué torneo se canceló y quedó sin campeona?", ops: ["Clausura 2020", "Apertura 2019", "Guardianes 2021"], ok: 0, fb: "La pandemia detuvo el Clausura 2020. Es el único torneo sin título." },
    { q: "¿En qué estadio se rompió el récord de asistencia, con 58,156 personas?", ops: ["Akron", "BBVA", "Azteca"], ok: 2, fb: "Fue en la final del Clausura 2023 entre América y Pachuca." },
    { q: "¿Qué club ganó el primer título de la CONCACAF para México, en 2026?", ops: ["América", "Tigres", "Monterrey"], ok: 0, fb: "América venció al Washington Spirit en mayo de 2026." }
  ];

  var SEMIS = [["Monterrey", "Chivas"], ["América", "Pumas"]];
  var APODOS = { "Monterrey": "Rayadas", "Chivas": "Chivas", "América": "Águilas", "Pumas": "Pumas" };

  /* ---------------- utilidades ---------------- */
  function alVer(elementos, fn, opciones) {
    if (!("IntersectionObserver" in window)) { elementos.forEach(fn); return; }
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { fn(e.target); obs.unobserve(e.target); }
      });
    }, opciones || { threshold: 0.3 });
    elementos.forEach(function (el) { obs.observe(el); });
  }

  function contar(el) {
    var meta = Number(el.getAttribute("data-to"));
    var sep = el.hasAttribute("data-sep");
    var formato = function (n) { return sep ? n.toLocaleString("en-US") : String(n); };
    if (reducido) { el.textContent = formato(meta); return; }
    var t0 = null, dur = 1400;
    function paso(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      var suave = 1 - Math.pow(1 - p, 3);
      el.textContent = formato(Math.round(meta * suave));
      if (p < 1) requestAnimationFrame(paso);
    }
    requestAnimationFrame(paso);
  }

  function guardar(clave, valor) { try { localStorage.setItem(clave, valor); } catch (e) {} }
  function leer(clave) { try { return localStorage.getItem(clave); } catch (e) { return null; } }

  function compartir(texto, avisoEl) {
    var url = location.href.split("#")[0];
    if (navigator.share) {
      navigator.share({ text: texto, url: url }).catch(function () {});
      return;
    }
    var completo = texto + " " + url;
    var listo = function () { if (avisoEl) { avisoEl.hidden = false; setTimeout(function () { avisoEl.hidden = true; }, 2500); } };
    if (navigator.clipboard) { navigator.clipboard.writeText(completo).then(listo).catch(function () {}); }
  }

  /* ---------------- barra de progreso ---------------- */
  var barra = $("#progreso i");
  function progreso() {
    var max = document.documentElement.scrollHeight - innerHeight;
    barra.style.width = (max > 0 ? Math.min(100, scrollY / max * 100) : 0) + "%";
  }
  addEventListener("scroll", progreso, { passive: true });
  progreso();

  /* ---------------- himno ---------------- */
  var audio = $("#hAudio"), play = $("#hPlay"), balon = $("#balon");
  function mmss(t) { if (!isFinite(t)) return "0:00"; var m = Math.floor(t / 60), sg = Math.floor(t % 60); return m + ":" + (sg < 10 ? "0" : "") + sg; }
  function alternar() { if (audio.paused) { audio.play().catch(function () {}); } else { audio.pause(); } }
  play.addEventListener("click", alternar);
  if (balon) balon.addEventListener("click", alternar);
  audio.addEventListener("play", function () { play.classList.add("sonando"); if (balon) balon.classList.add("sonando"); });
  audio.addEventListener("pause", function () { play.classList.remove("sonando"); if (balon) balon.classList.remove("sonando"); });
  audio.addEventListener("ended", function () { $("#hRelleno").style.width = "0%"; $("#hTiempo").textContent = "0:00"; });
  audio.addEventListener("timeupdate", function () {
    $("#hRelleno").style.width = (audio.duration ? audio.currentTime / audio.duration * 100 : 0) + "%";
    $("#hTiempo").textContent = mmss(audio.currentTime);
  });
  /* Arranque automático: el navegador solo deja sonar audio después de que la persona
     interactúa (un toque, un clic o una tecla). Primero se intenta al cargar; si el
     navegador lo bloquea, suena con la primera interacción en cualquier parte de la página. */
  var pausadoAMano = false;
  play.addEventListener("click", function () { if (!audio.paused) return; pausadoAMano = true; });
  function arrancar(e) {
    // El botón de play y el balón ya controlan el audio por su cuenta
    if (e && e.target && e.target.closest && e.target.closest("#hPlay, #balon, #hBarra")) { quitar(); return; }
    quitar();
    if (pausadoAMano || !audio.paused) return;
    audio.play().catch(function () {});
  }
  var eventos = ["pointerdown", "touchend", "keydown"];
  function quitar() { eventos.forEach(function (ev) { document.removeEventListener(ev, arrancar, true); }); }
  audio.preload = "auto";
  audio.play().then(quitar).catch(function () {
    eventos.forEach(function (ev) { document.addEventListener(ev, arrancar, { capture: true, passive: true }); });
  });

  $("#hBarra").addEventListener("click", function (e) {
    if (!audio.duration) return;
    var r = e.currentTarget.getBoundingClientRect();
    audio.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * audio.duration;
  });

  /* ---------------- contadores ---------------- */
  alVer(Array.prototype.slice.call(document.querySelectorAll(".num")), contar);
  alVer(Array.prototype.slice.call(document.querySelectorAll(".barra")), function (el) { el.classList.add("llena"); });

  /* ---------------- línea del tiempo ---------------- */
  $("#timeline").innerHTML = HITOS.map(function (h) {
    return '<article class="hito' + (h.destacado ? " destacado" : "") + (h.foto ? " con-foto" : "") + '" role="listitem">' +
      (h.foto ? '<div class="h-foto"><img src="' + h.foto + '" alt="' + h.alt + '" width="640" height="400" loading="lazy"></div>' : '') +
      '<span class="emoji" aria-hidden="true">' + h.emoji + '</span>' +
      '<div class="anio">' + h.anio + '</div><div class="fecha">' + h.fecha + '</div>' +
      '<h3>' + h.titulo + '</h3><p>' + h.texto + '</p></article>';
  }).join("");
  alVer(Array.prototype.slice.call(document.querySelectorAll(".hito")), function (el) { el.classList.add("ver"); }, { threshold: 0.2 });

  /* ---------------- campeonas ---------------- */
  function global(f) {
    var a = f[3].split("-").map(Number), b = f[4].split("-").map(Number);
    return (a[0] + b[0]) + "-" + (a[1] + b[1]);
  }

  var titulos = {};
  FINALES.forEach(function (f) { if (f[1]) titulos[f[1]] = (titulos[f[1]] || 0) + 1; });
  var ranking = Object.keys(titulos).sort(function (a, b) { return titulos[b] - titulos[a]; });

  $("#ranking").innerHTML = ranking.map(function (club) {
    var copas = "";
    for (var i = 0; i < titulos[club]; i++) copas += '<span style="transition-delay:' + (i * 90) + 'ms"><img class="copita" src="trofeo-mini.png" alt="" width="32" height="64"></span>';
    return '<button type="button" class="rank" data-club="' + club + '" aria-label="' + club + ', ' + titulos[club] + ' títulos. Ver sus finales">' +
      escudo(club) + '<span class="nom">' + club + '</span><span class="trofeos" aria-hidden="true">' + copas + '</span>' +
      '<span class="total">' + titulos[club] + '</span></button>';
  }).join("");
  alVer([$("#ranking")], function (el) {
    el.querySelectorAll(".trofeos span").forEach(function (s) { s.classList.add("on"); });
  });

  var detalle = $("#detalle");
  function abrirClub(club) {
    document.querySelectorAll(".rank").forEach(function (b) { b.classList.toggle("activo", b.getAttribute("data-club") === club); });
    var suyas = FINALES.filter(function (f) { return f[1] === club || f[2] === club; });
    var ganadas = suyas.filter(function (f) { return f[1] === club; }).length;
    detalle.innerHTML = '<h3>' + escudo(club) + club + ': ' + ganadas + ' de ' + suyas.length + ' finales ganadas</h3>' +
      suyas.map(function (f) {
        var gano = f[1] === club;
        var rival = gano ? f[2] : f[1];
        return '<div class="fila"><span>' + f[0] + '</span>' +
          '<span class="' + (gano ? "gano" : "perdio") + '">' + (gano ? "Campeona ✓" : "Subcampeona") + ' vs ' + rival + '</span>' +
          '<span class="res">Global ' + (gano ? global(f) : global(f).split("-").reverse().join("-")) + (f[5] ? " · " + f[5] : "") + '</span></div>';
      }).join("") +
      '<button type="button" id="cerrar">← Ver todos los clubes</button>';
    detalle.hidden = false;
    $("#cerrar").addEventListener("click", function () {
      detalle.hidden = true;
      document.querySelectorAll(".rank").forEach(function (b) { b.classList.remove("activo"); });
    });
  }
  document.querySelectorAll(".rank").forEach(function (b) {
    b.addEventListener("click", function () { abrirClub(b.getAttribute("data-club")); });
  });

  function pintarFinales(lista) {
    $("#finales").innerHTML = lista.slice().reverse().map(function (f) {
      if (!f[1]) {
        return '<div class="final cancelado" role="listitem"><div class="torneo">' + f[0] + '</div>' +
          '<div class="camp">Sin campeona</div><div class="marc">' + f[5] + '</div></div>';
      }
      return '<div class="final" role="listitem"><div class="torneo">' + f[0] + '</div>' +
        '<div class="camp">' + escudo(f[1]) + f[1] + ' <img class="copita chica" src="trofeo-mini.png" alt="" width="32" height="64"></div>' +
        '<div class="sub">' + escudo(f[2]) + 'vs ' + f[2] + '</div>' +
        '<div class="marc">Global ' + global(f) + ' (' + f[3] + ' y ' + f[4] + ')' + (f[5] ? '<br>' + f[5] : '') + '</div></div>';
    }).join("");
    $("#cuenta").textContent = lista.length + " de " + FINALES.length;
  }
  pintarFinales(FINALES);
  $("#buscar").addEventListener("input", function (e) {
    var q = e.target.value.trim().toLowerCase();
    pintarFinales(!q ? FINALES : FINALES.filter(function (f) {
      return [f[0], f[1] || "", f[2] || "", f[5]].join(" ").toLowerCase().indexOf(q) > -1;
    }));
  });

  /* ---------------- club de los 100 ---------------- */
  $("#cien").innerHTML = CIEN.map(function (n) {
    return '<figure class="goleadora"><img src="fotos/' + n[1] + '.jpg" alt="' + n[0] + '" width="240" height="240" loading="lazy"><figcaption>' + n[0] + '</figcaption></figure>';
  }).join("");

  /* ---------------- récords ---------------- */
  $("#recordsGrid").innerHTML = RECORDS.map(function (r) {
    return '<div class="record"><span class="ico" aria-hidden="true">' + r.ico + '</span><b>' + r.num + '</b><h3>' + r.titulo + '</h3><p>' + r.texto + '</p></div>';
  }).join("");

  /* ---------------- quiz ---------------- */
  var actual = 0, puntos = 0, bloqueado = false;
  var letras = ["A", "B", "C"];
  function pregunta() {
    bloqueado = false;
    var p = PREGUNTAS[actual];
    $("#qPaso").textContent = (actual + 1) + " / " + PREGUNTAS.length;
    $("#qBar").style.width = ((actual + 1) / PREGUNTAS.length * 100) + "%";
    $("#qPregunta").textContent = p.q;
    $("#qFeedback").textContent = "";
    $("#qOpciones").innerHTML = p.ops.map(function (o, i) {
      return '<button type="button" class="q-op" data-i="' + i + '"><b>' + letras[i] + '</b><span>' + o + '</span></button>';
    }).join("");
  }
  $("#qOpciones").addEventListener("click", function (e) {
    var b = e.target.closest(".q-op");
    if (!b || bloqueado) return;
    bloqueado = true;
    var p = PREGUNTAS[actual], elegida = Number(b.getAttribute("data-i"));
    var botones = document.querySelectorAll(".q-op");
    botones.forEach(function (x) { x.disabled = true; });
    if (elegida === p.ok) { b.classList.add("bien"); puntos++; }
    else { b.classList.add("mal"); botones[p.ok].classList.add("bien"); }
    $("#qFeedback").textContent = p.fb;
    setTimeout(function () {
      actual++;
      if (actual < PREGUNTAS.length) pregunta(); else final();
    }, 1700);
  });
  function final() {
    $("#quizCard").hidden = true;
    $("#qFinal").hidden = false;
    var t = PREGUNTAS.length, titulo, texto;
    if (puntos === t) { titulo = "¡Perfecto! " + puntos + "/" + t; texto = "Sabes más de la Liga Femenil que muchos comentaristas."; }
    else if (puntos >= t - 2) { titulo = "¡Muy bien! " + puntos + "/" + t; texto = "Te faltó poquito para el doctorado en fútbol femenil."; }
    else if (puntos >= t / 2) { titulo = "Nada mal: " + puntos + "/" + t; texto = "Vas bien. Échale otro ojo a la línea del tiempo y vuelve a intentarlo."; }
    else { titulo = puntos + "/" + t; texto = "Hoy aprendiste algo nuevo. ¡La liga tiene mucha historia por descubrir!"; }
    $("#qTitulo").textContent = titulo;
    $("#qTexto").textContent = texto;
    var mejor = Number(leer("femenil-quiz") || 0);
    if (puntos > mejor) guardar("femenil-quiz", puntos);
  }
  $("#qOtra").addEventListener("click", function () {
    actual = 0; puntos = 0;
    $("#qFinal").hidden = true; $("#quizCard").hidden = false;
    pregunta();
  });
  $("#qCompartir").addEventListener("click", function () {
    compartir("Saqué " + puntos + "/" + PREGUNTAS.length + " en el quiz de la Liga MX Femenil ⚽ ¿Me ganas?", $("#qCopiado"));
  });
  pregunta();

  /* ---------------- elige a tu campeona ---------------- */
  document.querySelectorAll(".cruce").forEach(function (c) {
    var par = SEMIS[Number(c.getAttribute("data-cruce")) - 1];
    c.innerHTML = '<button type="button" class="equipo" data-eq="' + par[0] + '">' + escudo(par[0]) + APODOS[par[0]] + '</button>' +
      '<span class="x">vs</span>' +
      '<button type="button" class="equipo" data-eq="' + par[1] + '">' + escudo(par[1]) + APODOS[par[1]] + '</button>';
  });
  function elegir(eq) {
    document.querySelectorAll(".equipo").forEach(function (b) { b.classList.toggle("elegida", b.getAttribute("data-eq") === eq); });
    $("#eleccion").innerHTML = '<img class="copita grande" src="trofeo-mini.png" alt="" width="32" height="64"> Tu campeona: ' + APODOS[eq] +
      "<small>¿Le atinas? Compártelo y lo revisamos después de la final.</small>" +
      '<button type="button" class="btn" id="compartirCampeona">Compartir mi predicción</button>' +
      '<p class="copiado" id="cCopiado" hidden>Texto copiado. ¡Pégalo donde quieras!</p>';
    $("#compartirCampeona").addEventListener("click", function () {
      compartir("Mi campeona del Apertura 2026 de la Liga Femenil: " + APODOS[eq] + " 🏆 ¿Y la tuya?", $("#cCopiado"));
    });
    guardar("femenil-campeona", eq);
  }
  document.querySelectorAll(".equipo").forEach(function (b) {
    b.addEventListener("click", function () { elegir(b.getAttribute("data-eq")); });
  });
  var previa = leer("femenil-campeona");
  if (previa && APODOS[previa]) elegir(previa);

  /* ---------------- la copa: vista 3D y vista normal ---------------- */
  (function copa() {
    var caja3d = $("#copa3d"), canvas = $("#copaCanvas"), cajaFoto = $("#copaFoto"), tilt = $("#copaTilt");
    var ayuda = $("#copaAyuda"), detalle = $("#copaDetalle");
    if (!caja3d) return;

    var DATOS = [
      { pos: [-18, 336, 50], titulo: "El balón", texto: "Una esfera de plata corona la copa: el balón como centro de todo." },
      { pos: [60, 262, 10], titulo: "Las ondas del viento", texto: "Las ondas representan el movimiento constante y la transformación de la mujer." },
      { pos: [26, 140, 8], titulo: "Plata ley .925", texto: "El cuerpo es de plata con pureza .925 y pesa 4 kilos." },
      { pos: [0, 32, 82], titulo: "Base de obsidiana", texto: "Labrada a mano, pesa 6 kilos y lleva los escudos de los clubes." }
    ];
    function mostrar(d) {
      $("#copaDTitulo").textContent = d.titulo;
      $("#copaDTexto").textContent = d.texto;
      detalle.classList.add("ver");
    }

    /* cambio de vista */
    var vista = "3d";
    document.querySelectorAll(".vista").forEach(function (b) {
      b.addEventListener("click", function () {
        vista = b.getAttribute("data-vista");
        document.querySelectorAll(".vista").forEach(function (x) {
          var on = x === b; x.classList.toggle("activa", on); x.setAttribute("aria-selected", on ? "true" : "false");
        });
        caja3d.hidden = vista !== "3d";
        cajaFoto.hidden = vista !== "foto";
        ayuda.textContent = vista === "3d" ? "Arrastra para girar · toca los puntos para ver detalles" : "Muévela con el dedo o inclina tu celular";
        if (vista === "3d") { detalle.classList.remove("ver"); arrancar3d(); } else { detalle.classList.remove("ver"); }
      });
    });

    /* vista normal: la foto se inclina */
    (function () {
      var rx = 4, ry = 8, tx = 4, ty = 8, arrastre = false, lx = 0, ly = 0;
      function pos(e) { return e.touches && e.touches[0] ? e.touches[0] : e; }
      tilt.addEventListener("pointerdown", function (e) { arrastre = true; var p = pos(e); lx = p.clientX; ly = p.clientY; if (e.pointerId !== undefined) tilt.setPointerCapture(e.pointerId); });
      tilt.addEventListener("pointermove", function (e) {
        if (!arrastre) return; var p = pos(e);
        ty = Math.max(-60, Math.min(60, ty + (p.clientX - lx) * 0.5));
        tx = Math.max(-25, Math.min(25, tx - (p.clientY - ly) * 0.3));
        lx = p.clientX; ly = p.clientY;
      });
      addEventListener("pointerup", function () { arrastre = false; });
      addEventListener("pointercancel", function () { arrastre = false; });
      if (window.DeviceOrientationEvent) {
        addEventListener("deviceorientation", function (e) {
          if (arrastre || e.gamma === null || vista !== "foto") return;
          ty = Math.max(-35, Math.min(35, e.gamma)); tx = Math.max(-20, Math.min(20, (e.beta || 40) - 40));
        });
      }
      function loop(t) {
        if (vista === "foto") {
          if (!arrastre && !reducido) ty += Math.sin(t * 0.0005) * 0.08;
          rx += (tx - rx) * 0.08; ry += (ty - ry) * 0.08;
          tilt.style.transform = "rotateX(" + rx + "deg) rotateY(" + ry + "deg)";
        }
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);
    })();

    /* vista 3D con Three.js */
    var arrancar3d = function () {};
    function sinTres() {
      document.querySelector('.vista[data-vista="foto"]').click();
      document.querySelector('.vista[data-vista="3d"]').hidden = true;
    }
    if (typeof THREE === "undefined") { sinTres(); return; }
    try {
      var escena = new THREE.Scene();
      var camara = new THREE.PerspectiveCamera(26, 3 / 4, 10, 4000);
      camara.position.set(0, 230, 1150);
      camara.lookAt(0, 190, 0);
      var render = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
      render.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      function ajustar() {
        var r = caja3d.getBoundingClientRect();
        if (!r.width) return;
        render.setSize(r.width, r.height, true);
        camara.aspect = r.width / r.height; camara.updateProjectionMatrix();
      }

      escena.add(new THREE.AmbientLight(0xffffff, 0.55));
      escena.add(new THREE.HemisphereLight(0xb9a6ff, 0x1c0b2e, 0.9));
      var l1 = new THREE.DirectionalLight(0xffffff, 1.3); l1.position.set(400, 700, 900); escena.add(l1);
      var l2 = new THREE.DirectionalLight(0xffd6e7, 0.7); l2.position.set(-650, 300, 400); escena.add(l2);
      var l3 = new THREE.DirectionalLight(0xffffff, 0.5); l3.position.set(200, -100, -600); escena.add(l3);
      var rosa = new THREE.PointLight(0xff3d7f, 0.9, 2600); rosa.position.set(-260, 380, 520); escena.add(rosa);

      var plata = new THREE.MeshStandardMaterial({ color: 0xe3e7ee, metalness: 0.6, roughness: 0.3 });
      var obsidiana = new THREE.MeshStandardMaterial({ color: 0x121016, metalness: 0.35, roughness: 0.22 });
      var grupo = new THREE.Group(); escena.add(grupo);

      // base de obsidiana con aro de plata y escudos
      var base = new THREE.Mesh(new THREE.CylinderGeometry(70, 80, 64, 64), obsidiana); base.position.y = 32; grupo.add(base);
      var aro = new THREE.Mesh(new THREE.TorusGeometry(70, 2.6, 12, 64), plata); aro.rotation.x = Math.PI / 2; aro.position.y = 64; grupo.add(aro);
      for (var i = 0; i < 16; i++) {
        var a = i / 16 * Math.PI * 2;
        var esc = new THREE.Mesh(new THREE.BoxGeometry(15, 18, 2), plata);
        esc.position.set(Math.sin(a) * 76, 26, Math.cos(a) * 76);
        esc.rotation.y = a; esc.rotation.x = -0.17;
        grupo.add(esc);
      }

      // cuerpo: ondas de viento (tubos aplanados que suben en curva)
      function onda(puntos, grosor) {
        var curva = new THREE.CatmullRomCurve3(puntos.map(function (p) { return new THREE.Vector3(p[0], p[1], p[2] || 0); }));
        var g = new THREE.TubeGeometry(curva, 80, grosor, 14, false);
        g.scale(1, 1, 0.26);
        return new THREE.Mesh(g, plata);
      }
      grupo.add(onda([[0, 60], [22, 112], [28, 165], [8, 218], [-14, 262], [-20, 292]], 17));
      grupo.add(onda([[14, 168, 4], [44, 236, 6], [70, 290, 6], [92, 336, 6]], 10));
      grupo.add(onda([[18, 160, -6], [56, 214, -8], [86, 252, -8], [108, 286, -8]], 7));
      grupo.add(onda([[-6, 246, 8], [-46, 270, 10], [-98, 286, 10]], 4));
      grupo.add(onda([[-6, 236, -8], [-44, 252, -10], [-92, 258, -10]], 3.2));
      // balón de plata
      var bola = new THREE.Mesh(new THREE.SphereGeometry(48, 48, 32), new THREE.MeshStandardMaterial({ color: 0xf1f3f7, metalness: 0.75, roughness: 0.18 }));
      bola.position.set(-18, 336, 0); grupo.add(bola);

      // sombra suave
      var lienzo = document.createElement("canvas"); lienzo.width = lienzo.height = 128;
      var cx = lienzo.getContext("2d"), gr = cx.createRadialGradient(64, 64, 4, 64, 64, 64);
      gr.addColorStop(0, "rgba(0,0,0,.55)"); gr.addColorStop(1, "rgba(0,0,0,0)"); cx.fillStyle = gr; cx.fillRect(0, 0, 128, 128);
      var sombra = new THREE.Mesh(new THREE.PlaneGeometry(320, 320), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(lienzo), transparent: true, depthWrite: false }));
      sombra.rotation.x = -Math.PI / 2; sombra.position.y = -1; grupo.add(sombra);

      // puntos con información
      var puntos = DATOS.map(function (d) {
        var el = document.createElement("button");
        el.type = "button"; el.className = "punto"; el.setAttribute("aria-label", d.titulo);
        caja3d.appendChild(el);
        el.addEventListener("click", function () {
          puntos.forEach(function (p) { p.el.classList.remove("activo"); });
          el.classList.add("activo"); mostrar(d);
        });
        return { el: el, pos: new THREE.Vector3(d.pos[0], d.pos[1], d.pos[2]) };
      });
      function moverPuntos() {
        var r = caja3d.getBoundingClientRect();
        puntos.forEach(function (p) {
          var mundo = p.pos.clone().applyMatrix4(grupo.matrixWorld);
          var ndc = mundo.clone().project(camara);
          var frente = p.pos.clone().applyQuaternion(grupo.quaternion);
          p.el.style.left = ((ndc.x * 0.5 + 0.5) * r.width) + "px";
          p.el.style.top = ((1 - (ndc.y * 0.5 + 0.5)) * r.height) + "px";
          p.el.classList.toggle("oculto", !(ndc.z < 1 && frente.z > -40));
        });
      }

      var gy = 0.4, gx = 0.06, my = 0.4, mx = 0.06, arr = false, px = 0, py = 0;
      function pos(e) { return e.touches && e.touches[0] ? e.touches[0] : e; }
      canvas.addEventListener("pointerdown", function (e) { arr = true; caja3d.classList.add("arrastrando"); var p = pos(e); px = p.clientX; py = p.clientY; });
      addEventListener("pointermove", function (e) {
        if (!arr) return; var p = pos(e);
        my += (p.clientX - px) * 0.008; mx = Math.max(-0.5, Math.min(0.5, mx - (p.clientY - py) * 0.006));
        px = p.clientX; py = p.clientY;
      });
      function soltar() { arr = false; caja3d.classList.remove("arrastrando"); }
      addEventListener("pointerup", soltar); addEventListener("pointercancel", soltar);
      addEventListener("resize", ajustar);

      var visible = true, andando = false;
      function animar(t) {
        if (!visible || vista !== "3d") { andando = false; return; }
        if (!arr && !reducido) my += 0.004;
        gy += (my - gy) * 0.09; gx += (mx - gx) * 0.09;
        grupo.rotation.y = gy; grupo.rotation.x = gx; grupo.updateMatrixWorld();
        moverPuntos(); render.render(escena, camara);
        requestAnimationFrame(animar);
      }
      arrancar3d = function () { ajustar(); if (!andando) { andando = true; requestAnimationFrame(animar); } };
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) arrancar3d(); }, { rootMargin: "120px" }).observe(caja3d);
      }
      arrancar3d();
    } catch (err) { sinTres(); }
  })();
})();
