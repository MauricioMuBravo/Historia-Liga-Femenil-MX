[READMEFEM.md](https://github.com/user-attachments/files/35956121/READMEFEM.md)
# ⚽ Ellas juegan · Historia de la Liga MX Femenil

Infografía interactiva sobre la historia de la **Liga MX Femenil** (hoy Liga Femenil BBVA), desde su anuncio en 2016 hasta el Apertura 2026: las campeonas, el duelo de goleo entre **Alicia Cervantes** y **Charlyn Corral**, los récords, el trofeo en 3D y un quiz.

Hecha con **HTML, CSS y JavaScript puro**, más **Three.js** para el modelo 3D. Sin frameworks ni proceso de compilación: se publica tal cual en GitHub Pages.

👉 **[Ver la página](https://mauriciomubravo.github.io/NOMBRE-DEL-REPO/)**

---

## ✨ Qué tiene

| Sección | Qué hace |
|---|---|
| **Portada** | Imagen oficial «Hecha de historias», el balón oficial girando, contadores animados y el himno de la Liga Femenil (arranca con el primer toque en la página). |
| **Línea del tiempo** | 13 momentos clave con foto, de 2016 a 2026. Se desliza de lado. |
| **La copa** | El trofeo en **vista 3D** (Three.js, con puntos de información) y en **vista normal** (foto que se inclina al arrastrar o al mover el celular). |
| **Palmarés** | Ranking de clubes con una copa por título. Al tocar un club se ven todas sus finales; abajo, las 18 finales con buscador. |
| **Licha vs Charlyn** | El duelo por el récord de goleo y el club de las jugadoras con más de 100 goles. |
| **Récords** | Asistencia, títulos de goleo, venta récord, título de la CONCACAF y más. |
| **Quiz** | 6 preguntas, con botón para compartir el resultado. |
| **¿Quién será la campeona 18?** | Las semifinales del Apertura 2026: eliges a tu campeona y la compartes. |
| **Hecho por** | Ficha del autor con sus enlaces. |

Funciona en celular, tablet y computadora, y respeta la opción de **reducir movimiento** del sistema.

---

## 📁 Estructura

```
├── index.html          # Estructura y contenido
├── styles.css          # Diseño, colores y responsive
├── script.js           # Datos e interactividad
├── himno.mp3           # Himno de la Liga Femenil
├── balon.png           # Balón oficial (fondo transparente)
├── trofeo.png          # Trofeo (vista normal)
├── trofeo-mini.png     # Copitas del palmarés
├── portada-liga.jpg    # Imagen oficial de la portada
├── logo-femenil.png    # Logo de la liga
├── favicon.png         # Ícono de la pestaña
├── autor.jpg           # Foto del autor
├── escudos/            # Escudos de los clubes
└── fotos/              # Fotos de la línea del tiempo y de las goleadoras
```

---

## 🔄 Cómo actualizarla

Todos los datos están al inicio de `script.js`:

- **`FINALES`**: agrega la final nueva al final de la lista:
  ```js
  ["Apertura 2026", "Campeona", "Subcampeona", "ida", "vuelta", "nota opcional"],
  ```
  El ranking de clubes, las copas y el buscador se actualizan solos.
- **`HITOS`**: momentos de la línea del tiempo (`foto` es opcional).
- **`SEMIS`**: los cruces de la sección «¿Quién será la campeona?».
- **`PREGUNTAS`**: el quiz.

Los goles de **Licha y Charlyn** y los **contadores de la portada** (17 campeonatos, 192 goles…) están en `index.html`, en los atributos `data-to`.

> Después de la final del Apertura 2026 hay que actualizar la campeona 18, el contador de campeonatos y los goles del duelo.

---

## 🛠️ Tecnologías

- HTML5, CSS3 (Grid, Flexbox, animaciones, `prefers-reduced-motion`)
- JavaScript (IntersectionObserver, Web Share API, Web Audio, DeviceOrientation)
- [Three.js](https://threejs.org/) r149 para el trofeo en 3D
- GitHub Pages

---

## 📚 Fuentes

Datos: Wikipedia, Récord, La Lista, Criterio Hidalgo, El Financiero y Notigape. Actualizados al 6 de diciembre de 2026.

Las fotos, escudos, logo, himno e imagen de portada pertenecen a la Liga Femenil BBVA, a los clubes y a los medios correspondientes. Se usan con fines informativos y sin fines comerciales.

---

## 👤 Autor

**Mauricio Muñoz Bravo** · QA Tester y Desarrollador Front-End

- Instagram: [@elmaurienlared](https://www.instagram.com/elmaurienlared/)
- GitHub: [MauricioMuBravo](https://github.com/MauricioMuBravo)
- LinkedIn: [Mauricio Muñoz Bravo](https://www.linkedin.com/in/mauricio-mu%C3%B1oz-bravo-b4a26722a/)

*Nos vemos en la red.* 🌐
