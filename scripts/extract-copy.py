import re, html as H, glob, io, os

def extract(fname):
    raw = open(fname, encoding='utf-8').read()
    raw = re.sub(r'<(script|style|noscript)[^>]*>.*?</\1>', '', raw, flags=re.S)
    m = re.search(r'<main.*?</main>', raw, re.S)
    body = m.group(0) if m else raw
    body = re.sub(r'<(br|/p|/div|/h[1-6]|/li|/section)[^>]*>', '\n', body)
    body = re.sub(r'<[^>]+>', ' ', body)
    body = H.unescape(body)
    out, seen = [], set()
    for l in body.split('\n'):
        l = re.sub(r'\s+', ' ', l).strip()
        if l and l not in seen and len(l) > 2:
            seen.add(l)
            out.append(l)
    return out

fs = [f for f in sorted(glob.glob('docs/research/dreamchasersac/source/*.html')) if 'home' not in f]
o = io.open('docs/research/dreamchasersac/source/_copy.txt', 'w', encoding='utf-8')
for f in fs:
    key = os.path.basename(f).replace('.html', '')
    o.write('\n########## ' + key + ' ##########\n')
    for l in extract(f):
        o.write(l + '\n')
o.close()
print('wrote', len(fs), 'pages')
