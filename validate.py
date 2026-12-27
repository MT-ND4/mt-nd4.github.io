from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit,unquote
import csv,json,re
ROOT=Path(__file__).resolve().parents[1]
class Parser(HTMLParser):
 def __init__(self):super().__init__();self.ids=set();self.links=[]
 def handle_starttag(self,tag,attrs):
  attrs=dict(attrs)
  if 'id' in attrs:
   assert attrs['id'] not in self.ids, ('duplicate id',attrs['id'])
   self.ids.add(attrs['id'])
  for k in ('href','src'):
   if k in attrs:self.links.append(attrs[k])
parsed={}
for path in ROOT.glob('*.html'):
 p=Parser();p.feed(path.read_text());parsed[path.name]=p
for file,p in parsed.items():
 for link in p.links:
  u=urlsplit(link)
  if u.scheme or u.netloc:continue
  target=unquote(u.path) or file
  assert (ROOT/target).exists(),(file,link,'missing file')
  if u.fragment and target.endswith('.html'):assert u.fragment in parsed[target].ids,(file,link,'missing anchor')
data=json.loads((ROOT/'data/variants.json').read_text())
assert len(data)==len({r['id'] for r in data})==174
assert sum(r['scope']=='ND4-only' for r in data)==151
assert sum(r['scope']=='ND4-only' and r['type']=='single nucleotide variant' for r in data)==149
assert sum(r['scope']=='Multi-gene / other' and r['type']=='Deletion' for r in data)==21
focus=[r for r in data if r['id']=='693354'][0]
assert focus['classification']=='Conflicting classifications of pathogenicity'
assert len(json.loads((ROOT/'data/references.json').read_text()))==32
print(f'PASS: {len(parsed)} pages; all internal links and anchors exist; dataset counts, uniqueness and central variant classification verified.')
