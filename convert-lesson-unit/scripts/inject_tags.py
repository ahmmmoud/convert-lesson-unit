"""Put the shared source-tag style + script into an HTML file (replaces any older lk-src-style / lk-src-script blocks).
usage: python -I inject_tags.py <file.html> [more files]"""
import sys,re,os
d=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'assets','tags')
css=open(os.path.join(d,'source-tags.css'),encoding='utf-8').read(); js=open(os.path.join(d,'source-tags.js'),encoding='utf-8').read()
blk='<style id="lk-src-style">'+css+'</style><script id="lk-src-script">'+js+'</script>'
for f in sys.argv[1:]:
  s=open(f,encoding='utf-8').read()
  s=re.sub(r'<style id="lk-src-style">[\s\S]*?</style>','',s); s=re.sub(r'<script id="lk-src-script">[\s\S]*?</script>','',s)
  i=s.lower().find('</head>')
  s=s[:i]+blk+s[i:] if i>=0 else blk+s
  open(f,'w',encoding='utf-8',newline='').write(s); print('ok',f)
