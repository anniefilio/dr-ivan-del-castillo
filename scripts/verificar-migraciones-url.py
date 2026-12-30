"""Validate route moves, canonical metadata and remaining source links before deployment."""
from pathlib import Path
from urllib.parse import urlsplit
import json,re,csv
ROOT=Path(__file__).resolve().parents[1]
manifest=json.loads((ROOT/'docs/migraciones-url.json').read_text())
migrations=manifest['migrations']
assert len({m['from'] for m in migrations})==len(migrations)
assert len({m['to'] for m in migrations})==len(migrations)
assert not {m['from'] for m in migrations}.intersection(m['to'] for m in migrations)
redirects={r['origen']:r for r in csv.DictReader((ROOT/'docs/redirecciones.csv').open())}
for move in migrations:
    old,new=move['from'],move['to']
    assert not (ROOT/old/'index.html').exists(),old
    target=ROOT/new/'index.html'
    assert target.is_file(),new
    body=target.read_text()
    canonical=re.search(r'<link rel="canonical" href="([^"]+)"',body).group(1)
    assert urlsplit(canonical).path.endswith('/'+new+'/'),canonical
    assert redirects['/'+old+'/']['destino']=='/'+new+'/'
    assert redirects['/'+old+'/']['codigo']=='301'
    for schema in re.findall(r'<script type="application/ld\+json">(.*?)</script>',body,re.S):json.loads(schema)
for page in ROOT.rglob('index.html'):
    if page.relative_to(ROOT).parts[0] in {'wordpress','borradores'}:continue
    text=page.read_text()
    assert not any('/'+m['from']+'/' in text for m in migrations),page
    for href in re.findall(r'(?:href|src)=["\'](/dr-ivan-del-castillo/[^"\']*)',text):
        path=href.removeprefix('/dr-ivan-del-castillo/').split('?')[0].split('#')[0]
        assert not path or (ROOT/path).exists(),(page,href)
print(f'OK: {len(migrations)} mudanzas únicas; canónicas, JSON-LD, 301 y enlaces locales válidos.')
