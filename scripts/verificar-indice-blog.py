"""Comprueba que el índice compacto conserve todos los artículos y temas."""
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

class Index(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_list = False
        self.in_feature = False
        self.links = []
        self.features = []
        self.topics = set()
        self.options = set()
        self.main_class = ''

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'main':
            self.main_class = attrs.get('class', '')
        if tag == 'ul' and 'data-blog-list' in attrs:
            self.in_list = True
        if self.in_list and tag == 'li':
            assert 'hidden' not in attrs, 'Los enlaces deben estar disponibles sin JavaScript'
            self.topics.add(attrs['data-topic'])
        if self.in_list and tag == 'a':
            assert attrs.get('target') != '_blank'
            self.links.append(attrs['href'])
        if tag == 'a' and 'blog-feature' in attrs.get('class', '').split():
            self.features.append(attrs['href'])
        if tag == 'option' and attrs.get('value'):
            self.options.add(attrs['value'])

    def handle_endtag(self, tag):
        if tag == 'ul':
            self.in_list = False

source = (ROOT / 'blog/index.html').read_text()
index = Index()
index.feed(source)
assert 'blog-index' in index.main_class.split()
assert len(index.links) == len(set(index.links)), 'Artículo duplicado en el archivo'
routes = {href.replace('/dr-ivan-del-castillo/', '/') for href in index.links}
articles = {'/' + path.parent.relative_to(ROOT).as_posix() + '/' for path in (ROOT / 'blog').glob('*/index.html')}
assert routes == articles, {'faltan': articles - routes, 'sobran': routes - articles}
assert len(index.features) == 2 and set(index.features).issubset(index.links)
assert index.topics == index.options, 'Temas del selector y del archivo distintos'
assert 'assets/blog-index.css?v=' in source and 'assets/blog-index.js?v=' in source
print(f'OK: {len(routes)} artículos únicos, {len(index.topics)} temas y 2 destacados; enlaces y recursos conservados.')
