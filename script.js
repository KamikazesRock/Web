// Cargar el archivo JSON solo para Victoria!
fetch('bbdd/canciones.json')
    .then(response => response.json())
    .then(canciones => {
        const container = document.getElementById('cancion-container');
        if (!container) return;

        // Buscar Victoria en la BBDD
        const nombreBuscado = 'Victoria';
        const cancion = canciones.find(c => c.titulo.toLowerCase() === nombreBuscado.toLowerCase());
        // Vaciar el contenedor por si acaso
        container.innerHTML = '';

        if (!cancion) {
            container.innerHTML = `<p style="color:white;">La canción "${nombreBuscado}" no está disponible.</p>`;
            return;
        }
        const card = document.createElement('div');
        card.className = 'cancion-card';
        // Título y disco
        const titulo = document.createElement('h3');
        if (cancion.disco_id == '' || cancion.tipo_disco == 'single'){
            titulo.textContent = `${cancion.titulo}`;
        }
        else{
            titulo.textContent = `${cancion.titulo} ${cancion.disco_id}`;
        }


        // Enlace (si existe)
        let enlaceHtml = '';
        if (cancion.enlace) {
            enlaceHtml = `<a href="${cancion.enlace}" target="_blank" class="cancion-enlace">🎵 Escuchar</a>`;
        }


        // Letra (con saltos de línea)
        const letra = document.createElement('div');
        letra.className = 'cancion-letra';
        letra.innerHTML = `<strong>Letra:</strong><pre>${cancion.letra}</pre>`;


        // Explicación
        const explicacion = document.createElement('div');
        explicacion.className = 'cancion-explicacion';
        explicacion.innerHTML = `<strong>Explicación:</strong><p>${cancion.explicacion}</p>`;

        // Montar la tarjeta
        if (cancion.explicacion == ""){
            card.innerHTML = `
            <h3>${titulo.textContent}</h3>
            <div class="cancion-letra"><strong>Letra:</strong><pre>${cancion.letra}</pre></div>
            `
        }
        else{card.innerHTML = `
            <h3>${titulo.textContent}</h3>
            <div class="cancion-letra"><strong>Letra:</strong><pre>${cancion.letra}</pre></div>
            <div class="cancion-explicacion"><p>${cancion.explicacion}</p></div>
            `;
        }
        
        


        container.appendChild(card);
    })
    .catch(error => {
        console.error('Error al cargar las canciones:', error);
        const container = document.getElementById('cancion-container');
        if (container) {
            container.innerHTML = '<p style="color:red;">Error al cargar los datos.</p>';
        }
    });


// // Cargar el archivo JSON de todas las canciones
// fetch('bbdd/canciones.json')
//     .then(response => response.json())
//     .then(canciones => {
//         const container = document.getElementById('cancion-container');
//         if (!container) return;

//         canciones.forEach(cancion => {
//             // Crear un elemento para cada canción
//             const card = document.createElement('div');
//             card.className = 'cancion-card';

//             // Título y disco
//             const titulo = document.createElement('h3');
//             titulo.textContent = `${cancion.titulo} (${cancion.disco_id})`;

//             // Enlace (si existe)
//             let enlaceHtml = '';
//             if (cancion.enlace) {
//                 enlaceHtml = `<a href="${cancion.enlace}" target="_blank" class="cancion-enlace">🎵 Escuchar</a>`;
//             }

//             // Letra (con saltos de línea)
//             const letra = document.createElement('div');
//             letra.className = 'cancion-letra';
//             letra.innerHTML = `<strong>Letra:</strong><pre>${cancion.letra}</pre>`;

//             // Explicación
//             const explicacion = document.createElement('div');
//             explicacion.className = 'cancion-explicacion';
//             explicacion.innerHTML = `<strong>Explicación:</strong><p>${cancion.explicacion}</p>`;

//             // Montar la tarjeta
//             card.innerHTML = `
//                 <h3>${cancion.titulo} (${cancion.disco_id})</h3>
//                 ${enlaceHtml}
//                 <div class="cancion-letra"><strong>Letra:</strong><pre>${cancion.letra}</pre></div>
//                 <div class="cancion-explicacion"><strong>Explicación:</strong><p>${cancion.explicacion}</p></div>
//             `;

//             container.appendChild(card);
//         });
//     })
//     .catch(error => console.error('Error al cargar las canciones:', error));


/* Menú de navegación */
(function () {
    const nav       = document.getElementById('mainNav');
    const navToggle = document.getElementById('navToggle');
    if (!nav || !navToggle) return;

    const cerrarMenu = () => {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Abrir menú');
    };

    navToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const abierto = nav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', abierto);
        navToggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    });

    nav.querySelectorAll('.nav-links a').forEach(enlace => {
        enlace.addEventListener('click', cerrarMenu);
    });

    document.addEventListener('click', (e) => {
        if (nav.classList.contains('open') && !nav.contains(e.target)) cerrarMenu();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') cerrarMenu();
    });

    // Resaltar sección activa
    const secciones = document.querySelectorAll('section[id]');
    const enlaces   = document.querySelectorAll('.nav-links a');
    if ('IntersectionObserver' in window && secciones.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                enlaces.forEach(enlace => {
                    const activo = enlace.getAttribute('href') === '#' + entry.target.id;
                    enlace.classList.toggle('active', activo);
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        secciones.forEach(s => observer.observe(s));
    }
})();

/* Sistema navegación música */

const PLATAFORMAS_CONFIG = {
    youtube_videoclip:{nombre: 'YouTube Videoclip', icono: 'https://cdn-icons-png.flaticon.com/512/174/174883.png' },
    youtube_music: { nombre: 'YouTube Music', icono: 'images/icono_youtube_music.svg' },
    amazon:        { nombre: 'Amazon Music',  icono: 'images/icono_amazon.png' },
    apple:         { nombre: 'Apple Music',   icono: 'images/icono_apple_music.jfif' },
    bandcamp:      { nombre: 'Bandcamp',      icono: 'images/icono_BandCamp.png' },
    boomplay:      { nombre: 'Boomplay',      icono: 'images/icono_boomplay.png' },
    deezer:        { nombre: 'Deezer',        icono: 'images/icono_deezer.png' },
    distrokid:     { nombre: 'DistroKid',     icono: 'images/icono_distrokid.png' },
    spotify:       { nombre: 'Spotify',       icono: 'https://cdn-icons-png.flaticon.com/512/174/174872.png' }
};

let discosData    = [];
let cancionesData = [];
let cancionActual = null;

/* Cargar datos */
async function cargarDatosMusicales() {
    try {
        const [rDiscos, rCanciones] = await Promise.all([
            fetch('bbdd/discos.json'),
            fetch('bbdd/canciones.json')
        ]);
        if (!rDiscos.ok)   throw new Error('No se pudo cargar discos.json');
        if (!rCanciones.ok) throw new Error('No se pudo cargar canciones.json');
        discosData    = await rDiscos.json();
        cancionesData = await rCanciones.json();
        renderCatalogo();
    } catch (err) {
        console.error('Error cargando datos musicales:', err);
        const grid = document.getElementById('discos-grid');
        if (grid) grid.innerHTML =
            '<p style="color:#ff8a65;text-align:center;">No se pudo cargar la discografía.</p>';
    }
}

/* Helpers */
function cancionesDeDisco(discoId) {
    return cancionesData.filter(c => c.disco_id.toLowerCase() === discoId.toLowerCase());
}

function crearListaPlataformas(plataformas) {
    const contenedor = document.createElement('div');
    contenedor.className = 'plataformas-lista';
    const entradas = Object.entries(plataformas || {});

    const hayLinks = entradas.some(([, url]) => url);
    if (!hayLinks) {
        const p = document.createElement('p');
        p.textContent = 'Enlaces no disponibles todavía.';
        p.style.fontSize = '0.9rem';
        p.style.opacity = '0.7';
        contenedor.appendChild(p);
        return contenedor;
    }

    entradas.forEach(([clave, url]) => {
        const config = PLATAFORMAS_CONFIG[clave];
        if (!config || !url) return;

        const a = document.createElement('a');
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.className = 'plataforma-enlace';

        const img = document.createElement('img');
        img.src = config.icono;
        img.alt = config.nombre;

        const span = document.createElement('span');
        span.textContent = config.nombre;

        a.appendChild(img);
        a.appendChild(span);
        contenedor.appendChild(a);
    });

    return contenedor;
}

/* Cambio de vista */
function mostrarVista(nombre) {
    document.querySelectorAll('.musica-vista').forEach(v => v.classList.remove('activa'));
    const vista = document.getElementById('vista-' + nombre);
    if (vista) vista.classList.add('activa');
}

/* Render catálogo */
function renderCatalogo() {
    const grid = document.getElementById('discos-grid');
    if (!grid) return;
    grid.innerHTML = '';

    discosData.forEach(disco => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'disco-card';
        card.dataset.id = disco.id;
        card.innerHTML = `
            <img src="${disco.imagen}" alt="Portada de ${disco.titulo}" loading="lazy">
            <div class="disco-card-info">
                <p class="disco-card-titulo">${disco.titulo}</p>
                <p class="disco-card-meta">
                    ${disco.tipo === 'single' ? 'Single' : 'Álbum'} · ${disco.año}
                </p>
            </div>
        `;
        card.addEventListener('click', () => {
            // Si es single con una única canción → directo al detalle de la canción
            if (disco.tipo === 'single') {
                const canciones = cancionesDeDisco(disco.id);
                if (canciones.length === 1) {
                    window.location.hash =
                        `musica/cancion/${encodeURIComponent(canciones[0].titulo)}`;
                    return;
                }
            }
            // Álbum (o single con varias canciones) → vista detalle del disco
            window.location.hash = `musica/disco/${disco.id}`;
        });
        grid.appendChild(card);
    });
}

/* Render detalle disco */
function mostrarDisco(discoId) {
    const disco = discosData.find(d => d.id === discoId);
    if (!disco) {
        mostrarVista('catalogo');
        return;
    }

    // Si es single con una única canción → saltamos directo al detalle de la canción.
    // Usamos replaceState para no dejar la vista intermedia en el historial.
    if (disco.tipo === 'single') {
        const canciones = cancionesDeDisco(disco.id);
        if (canciones.length === 1) {
            history.replaceState(
                null, '',
                `#musica/cancion/${encodeURIComponent(canciones[0].titulo)}`
            );
            mostrarCancion(canciones[0].titulo);
            return;
        }
    }

    document.getElementById('disco-titulo').textContent = disco.titulo;
    document.getElementById('disco-meta').textContent =
        `${disco.tipo === 'single' ? 'Single' : 'Álbum'} · ${disco.año}`;

    const img = document.getElementById('disco-imagen');
    img.src = disco.imagen;
    img.alt = `Portada de ${disco.titulo}`;

    // Lista de canciones
    const lista = document.getElementById('disco-canciones');
    lista.innerHTML = '';
    const canciones = cancionesDeDisco(disco.id);

    if (canciones.length === 0) {
        const li = document.createElement('li');
        li.style.counterIncrement = 'none';
        li.innerHTML = '<span style="opacity:0.7;font-size:0.9rem;padding-left:10px;">Lista de canciones no disponible.</span>';
        lista.appendChild(li);
    } else {
        canciones.forEach(c => {
            const li  = document.createElement('li');
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = c.titulo;
            btn.addEventListener('click', () => {
                window.location.hash =
                    `musica/cancion/${encodeURIComponent(c.titulo)}`;
            });
            li.appendChild(btn);
            lista.appendChild(li);
        });
    }

    // Plataformas
    const plataformas = document.getElementById('disco-plataformas');
    plataformas.innerHTML = '';
    plataformas.appendChild(crearListaPlataformas(disco.plataformas));

    mostrarVista('disco');
}

/* Render detalle canción */
function mostrarCancion(titulo) {
    const cancion = cancionesData.find(
        c => c.titulo.toLowerCase() === titulo.toLowerCase()
    );
    if (!cancion) {
        mostrarVista('catalogo');
        return;
    }
    cancionActual = cancion;

    const disco = discosData.find(d => d.id === cancion.disco_id);
    const esSingle = disco && disco.tipo === 'single';

    document.getElementById('cancion-titulo').textContent = cancion.titulo;

    // Línea de contexto (disco/single)
    const meta = document.getElementById('cancion-disco-meta');
    if (disco) {
        if (esSingle) {
            // En un single no enlazamos al disco: volvería a esta misma canción
            meta.textContent = `Single "${disco.titulo}" · ${disco.año}`;
        } else {
            meta.innerHTML =
                `Disco: <a href="#musica/disco/${disco.id}">${disco.titulo}</a> (${disco.año})`;
        }
    } else {
        meta.textContent = '';
    }

    // Botón "volver" según contexto
    const btnVolver = document.querySelector('#vista-cancion .btn-volver');
    if (btnVolver) {
        if (!disco || esSingle) {
            btnVolver.textContent = '← Volver a la discografía';
            btnVolver.dataset.accion = 'volver-catalogo';
        } else {
            btnVolver.textContent = `← Volver a ${disco.titulo}`;
            btnVolver.dataset.accion = 'volver-disco';
        }
    }

    document.getElementById('cancion-letra').textContent =
        cancion.letra || 'Letra no disponible.';
    document.getElementById('cancion-explicacion').textContent =
        cancion.explicacion || 'Explicación no disponible.';

    // Plataformas: las de la canción o, si no hay, las del disco
    const plataformas = document.getElementById('cancion-plataformas');
    plataformas.innerHTML = '';
    const tienePropias = cancion.plataformas &&
                         Object.values(cancion.plataformas).some(Boolean);
    plataformas.appendChild(
        crearListaPlataformas(tienePropias ? cancion.plataformas : (disco?.plataformas || {}))
    );

    mostrarVista('cancion');
}

/* Router por hash */
function routerMusica() {
    const hash   = window.location.hash.replace(/^#/, '');
    const partes = hash.split('/').filter(Boolean);

    if (partes[0] === 'musica' && partes[1] === 'disco' && partes[2]) {
        mostrarDisco(decodeURIComponent(partes[2]));
    } else if (partes[0] === 'musica' && partes[1] === 'cancion' && partes[2]) {
        mostrarCancion(decodeURIComponent(partes[2]));
    } else {
        mostrarVista('catalogo');
    }
}

/* ---------- Botones "Volver" ---------- */
document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-volver');
    if (!btn) return;

    if (btn.dataset.accion === 'volver-catalogo') {
        window.location.hash = 'musica';
    } else if (btn.dataset.accion === 'volver-disco') {
        if (cancionActual && cancionActual.disco_id) {
            window.location.hash = `musica/disco/${cancionActual.disco_id}`;
        } else {
            window.location.hash = 'musica';
        }
    }
});

/* Inicialización */
window.addEventListener('hashchange', () => {
    routerMusica();
    if (window.location.hash.startsWith('#musica')) {
        const el = document.getElementById('musica');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
});

(async function init() {
    await cargarDatosMusicales();
    routerMusica();
    if (window.location.hash.startsWith('#musica/')) {
        const el = document.getElementById('musica');
        if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
})();
