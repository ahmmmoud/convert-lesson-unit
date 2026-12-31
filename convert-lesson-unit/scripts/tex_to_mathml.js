/* Turn TeX maths in lesson HTML files into MathML (in place), so pages need no KaTeX CDN.
   Converts \( … \) (inline), \[ … \] and $ … $ (display) in the page text and inside question JSON.
   Setup once, in this scripts folder:  npm install katex@0.16
   Usage:  node tex_to_mathml.js path/to/lesson.html [more.html ...]
   Write the maths as TeX while building, run this last (after inline_kit.py), and check the pages. */
const fs=require('fs'), katex=require('katex');
const dec=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&nbsp;/g,' ').replace(/&minus;/g,'−').replace(/&amp;/g,'&');
let n=0, bad=[];
function conv(s){
  const r=(tex,display)=>{ n++; try{ return katex.renderToString(dec(tex).trim(),{output:'mathml',displayMode:display,throwOnError:true}); }catch(e){ bad.push(tex+' :: '+e.message); return katex.renderToString(dec(tex).trim(),{output:'mathml',displayMode:display,throwOnError:false}); } };
  return s.replace(/\$\$([\s\S]+?)\$\$/g,(m,t)=>r(t,true)).replace(/\\\[([\s\S]+?)\\\]/g,(m,t)=>r(t,true)).replace(/\\\(([\s\S]+?)\\\)/g,(m,t)=>r(t,false));
}
function walk(v){ if(typeof v==='string') return conv(v); if(Array.isArray(v)) return v.map(walk); if(v&&typeof v==='object'){ for(const k in v) v[k]=walk(v[k]); return v;} return v; }
for(const f of process.argv.slice(2)){
  let h=fs.readFileSync(f,'utf8'); const before=n;
  // protect kit/style/template-script blocks; convert JSON scripts by parsing; convert text between tags
  const parts=h.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>)/);
  for(let i=0;i<parts.length;i++){
    const p=parts[i];
    if(/^<script type="application\/json">/.test(p)){
      const body=p.slice(p.indexOf('>')+1,p.lastIndexOf('</script>'));
      if(!/\\\(|\\\[|\$\$/.test(body)) continue;
      const j=walk(JSON.parse(body)); parts[i]='<script type="application/json">'+JSON.stringify(j).replace(/<\/script/gi,'<\\/script')+'</script>';
    } else if(!/^<(script|style)/.test(p)){
      parts[i]=conv(p);
    }
  }
  fs.writeFileSync(f,parts.join(''));
  console.log(f.split(/[\\/]/).pop(), n-before);
}
if(bad.length) console.log('BAD\n'+bad.join('\n'));
