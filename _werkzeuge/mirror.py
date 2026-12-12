#!/usr/bin/env python3
"""1:1-Kopie der Webflow-Seite: original-html/*.html -> site/ mit lokalen Assets."""
import re, sys, pathlib, urllib.request, urllib.parse, html as H
root = pathlib.Path(__file__).resolve().parent.parent
src, out = root/'original-html', root/'site'
assets = out/'assets'; assets.mkdir(parents=True, exist_ok=True)
CDN = re.compile(r'https://cdn\.prod\.website-files\.com/[^\s"\')<>]+')
got = {}
def local(url, prefix=''):
    url = H.unescape(url).split('?')[0].split('#')[0]
    if url in got: return prefix + got[url]
    name = urllib.parse.unquote(url.rsplit('/',1)[1])
    sub = 'js' if name.endswith('.js') else 'css' if name.endswith('.css') else 'fonts' if re.search(r'\.(ttf|otf|woff2?)$', name) else 'img'
    dest = assets/sub/name; dest.parent.mkdir(exist_ok=True)
    if not dest.exists():
        urllib.request.urlretrieve(url.replace(' ', '%20'), dest)
    got[url] = f'assets/{sub}/{urllib.parse.quote(name)}'
    return prefix + got[url]
# jQuery (Webflow nutzt 3.5.1)
jq = assets/'js'/'jquery-3.5.1.min.js'; jq.parent.mkdir(exist_ok=True)
if not jq.exists():
    import tarfile, io
    data = urllib.request.urlopen('https://registry.npmjs.org/jquery/-/jquery-3.5.1.tgz').read()
    with tarfile.open(fileobj=io.BytesIO(data)) as t: jq.write_bytes(t.extractfile('package/dist/jquery.min.js').read())
PAGES = ['index','mama-fit','mama-fit-regeneration','mama-fit-betreuung','impressum','agbs','datenschutz']
for p in PAGES:
    t = (src/f'{p}.html').read_text(encoding='utf-8')
    # CSS-Datei: lokal speichern und ihre url(...) ebenfalls lokal machen
    for css in set(re.findall(r'https://cdn\.prod\.website-files\.com/[^"]+\.css', t)):
        rel = local(css)
        f = out/urllib.parse.unquote(rel)
        c = f.read_text(encoding='utf-8')
        c = CDN.sub(lambda m: local(m.group(0), '../../'), c)
        f.write_text(c, encoding='utf-8')
    t = CDN.sub(lambda m: local(m.group(0)), t)
    t = re.sub(r'https://d3e54v103j8qbb\.cloudfront\.net/js/jquery-3\.5\.1\.min\.[^"]+', 'assets/js/jquery-3.5.1.min.js', t)
    t = re.sub(r'<link[^>]*href="https://cdn\.prod\.website-files\.com"[^>]*>', '', t)
    t = re.sub(r'\s(integrity|crossorigin)="[^"]*"', '', t)
    # interne Links
    t = re.sub(r'href="(?:https://www\.fem-kursraum\.com)?/(mama-fit-regeneration|mama-fit-betreuung|mama-fit|impressum|agbs|datenschutz)(#[^"]*)?"', lambda m: f'href="{m.group(1)}.html{m.group(2) or ""}"', t)
    t = re.sub(r'href="(?:https://www\.fem-kursraum\.com)?/(#[^"]*)?"', lambda m: f'href="index.html{m.group(1) or ""}"', t)
    # Kontaktformular: statt Webflow-Server per E-Mail-Programm senden
    if 'w-form' in t:
        t = t.replace('</body>', '<script src="assets/js/kontakt.js"></script></body>')
    (out/f'{p}.html').write_text(t, encoding='utf-8')
    print('ok', p)
print(len(got), 'Dateien von Webflow lokal gespeichert')
