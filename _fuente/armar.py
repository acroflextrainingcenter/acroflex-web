"""Arma las páginas de la web de Acroflex.

Las páginas nuevas están en _fuente/paginas/<nombre>.html: la primera línea es
`titulo | descripcion | seccion del menu` y el resto es el contenido de <main>.
Este script les pone la cabecera, el menú, el pie legal y los scripts, y deja
el resultado en la raíz (<nombre>.html). La tienda y las páginas legales solo
reciben el menú nuevo (entre <!-- MENU --> y <!-- /MENU -->).

Las piezas que se repiten en varias páginas (cuidado del cuerpo, el local,
preguntas sobre miedos) están en _fuente/bloques/<nombre>.html y se insertan con
`<!-- BLOQUE nombre -->`. Se le pueden pasar datos: `<!-- BLOQUE nombre fondo="wash" -->`
reemplaza {{fondo}} dentro del bloque.

Uso: python3 _fuente/armar.py
"""
import hashlib, pathlib, re

RAIZ = pathlib.Path(__file__).resolve().parent.parent
FUENTE = RAIZ / "_fuente"


def version(nombre):
    """Huella corta del archivo: cambia cuando cambia el archivo, así los navegadores (Instagram incluido) no usan una copia vieja."""
    return hashlib.md5((RAIZ / nombre).read_bytes()).hexdigest()[:8]


def con_version(html):
    for nombre in ["sitio.css", "web.css", "web.js"]:
        html = re.sub(r'(href|src)="' + re.escape(nombre) + r'(\?v=[0-9a-f]+)?"', lambda m: f'{m.group(1)}="{nombre}?v={version(nombre)}"', html)
    return html
WA = "https://wa.me/51993813336?text=Hola%20Acroflex%20%F0%9F%A4%B8%20Quiero%20informaci%C3%B3n%20para%20inscribirme"
WA_SVG = '<svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg>'

MENU = [
    ("inicio", "index.html", "Inicio"),
    ("verano", "verano.html", "Verano ☀️"),
    ("cursos", None, "Cursos"),
    ("horarios", "horarios.html", "Horarios"),
    ("precios", "paquetes.html", "Precios"),
    ("tienda", "tienda.html", "Tienda"),
    ("nosotros", "nosotros.html", "Nosotros"),
    ("contacto", "contacto.html", "Contacto"),
]
CURSOS = [
    ("curso-jovenes-adultos.html", "Acroflex Jóvenes y Adultos", "Desde 14 años"),
    ("curso-flexipower.html", "FlexiPower", "Desde 15 años"),
    ("curso-teens.html", "Acroflex Teens", "De 7 a 13 años"),
    ("verano.html#acro", "Acrodance · nuevo", "Niños, jóvenes y adultos"),
    ("verano.html#base", "Base Atleta · nuevo", "Niños, jóvenes y adultos"),
    ("clases-1a1.html", "Clases 1:1", "Personalizadas"),
]

FUENTES = '<link rel="preconnect" href="https://fonts.googleapis.com" />\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n<link href="https://fonts.googleapis.com/css2?family=Anton&family=Barlow:wght@400;500;600;700;800&family=Montserrat:wght@400;600;700;800&display=swap" rel="stylesheet" />'

CLARITY = '<!-- Microsoft Clarity (proyecto "Acroflex"): mapas de calor y grabaciones de visitas; solo en el dominio real -->\n<script>if(/acroflextrainingcenter\\.com$/.test(location.hostname))(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","z87hg6o7b9");</script>'


def menu(activo, archivo=""):
    items = []
    for clave, href, texto in MENU:
        if clave == "cursos":
            actual = ' aria-current="page"'
            subs = "".join(
                f'<a href="{h}"{actual if h == archivo else ""}>{t}<small>{d}</small></a>' for h, t, d in CURSOS
            )
            items.append(f'<div class="sub"><button class="sub-btn" type="button">Cursos ▾</button><div class="sub-menu">{subs}</div></div>')
        else:
            cur = ' aria-current="page"' if clave == activo else ""
            items.append(f'<a href="{href}"{cur}>{texto}</a>')
    return (
        '<!-- MENU -->\n<a class="saltar" href="#contenido">Ir al contenido</a>\n<header class="top">\n  <div class="wrap top-in">\n'
        '    <a class="top-logo" href="index.html" aria-label="Acroflex, inicio"><img src="logo-192.png" alt="Acroflex Training Center" width="54" height="54" /></a>\n'
        f'    <nav class="menu" aria-label="Menú principal">{"".join(items)}<a class="mi-cuenta" href="https://acroflex-reservas.vercel.app/entrar">Mi cuenta</a></nav>\n'
        '    <a class="btn btn-orange top-cta" href="verano.html#v-precios">Inscríbete</a>\n'
        '    <button class="menu-btn" type="button" aria-label="Abrir menú" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>\n'
        '  </div>\n</header>\n<!-- /MENU -->'
    )


def flotantes():
    wa_blanco = WA_SVG.replace("<svg", '<svg fill="#fff" width="24" height="24"')
    return (
        f'<a class="wa-flota" href="{WA}" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">{WA_SVG}</a>\n'
        '<div class="barra-movil" role="region" aria-label="Inscripción y WhatsApp">\n  <a class="btn btn-orange" href="verano.html#v-precios">Ver precios e inscribirme</a>\n'
        f'  <a class="btn wa" href="{WA}" target="_blank" rel="noopener" aria-label="WhatsApp">{wa_blanco}</a>\n</div>'
    )


def con_bloques(texto):
    def poner(m):
        datos = dict(re.findall(r'(\w+)="([^"]*)"', m.group(2) or ""))
        bloque = (FUENTE / "bloques" / f"{m.group(1)}.html").read_text().strip()
        return re.sub(r"\{\{(\w+)\}\}", lambda v: datos.get(v.group(1), ""), bloque)
    return re.sub(r"<!-- BLOQUE ([\w-]+)((?: \w+=\"[^\"]*\")*) -->", poner, texto)


def armar_pagina(fuente):
    texto = con_bloques(fuente.read_text())
    # Verano: el horario sale de _fuente/verano-turnos.json (exportado de la página de turnos de verano)
    if "/*TURNOS*/[]" in texto:
        texto = texto.replace("/*TURNOS*/[]", (FUENTE / "verano-turnos.json").read_text().strip())
    cabecera, cuerpo = texto.split("\n", 1)
    titulo, descripcion, activo = [x.strip() for x in cabecera.split("|")]
    pie = (FUENTE / "pie.html").read_text()
    html = f"""<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<link rel="canonical" href="https://acroflextrainingcenter.com/{"" if fuente.name == "index.html" else fuente.name}" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>{titulo}</title>
<meta name="description" content="{descripcion}" />
<link rel="icon" href="logo-192.png" />
{FUENTES}
<link rel="stylesheet" href="sitio.css" />
<link rel="stylesheet" href="web.css" />
{CLARITY}
</head>
<body>
<!-- Generada con _fuente/armar.py desde _fuente/paginas/{fuente.name}: editar allá -->
{menu(activo, fuente.name)}
<main id="contenido">
{cuerpo.strip()}
</main>
{pie.strip()}
{flotantes()}
<script src="web.js"></script>
</body>
</html>
"""
    (RAIZ / fuente.name).write_text(con_version(html))
    print("armada", fuente.name)


def poner_menu(nombre, activo):
    p = RAIZ / nombre
    s = p.read_text()
    nuevo = menu(activo, nombre)
    if "<!-- MENU -->" in s:
        s = re.sub(r"<!-- MENU -->.*?<!-- /MENU -->", lambda m: nuevo, s, count=1, flags=re.S)
    else:
        s = re.sub(r'<header class="af-top">.*?</header>', lambda m: nuevo, s, count=1, flags=re.S)
    s = re.sub(r'<link href="https://fonts.googleapis.com/css2[^"]*" rel="stylesheet" />', lambda m: FUENTES.split("\n")[-1], s, count=1)
    if 'href="web.css' not in s:
        s = s.replace('<link rel="stylesheet" href="sitio.css" />', '<link rel="stylesheet" href="sitio.css" />\n<link rel="stylesheet" href="web.css" />', 1)
    if 'src="web.js' not in s:
        s = s.replace("</body>", f"{flotantes()}\n<script src=\"web.js\"></script>\n</body>", 1)
    p.write_text(con_version(s))
    print("menú en", nombre)


for f in sorted((FUENTE / "paginas").glob("*.html")):
    armar_pagina(f)
poner_menu("paquetes.html", "precios")
for n in ["terminos.html", "devoluciones.html", "privacidad.html", "libro-de-reclamaciones.html"]:
    poner_menu(n, "")
