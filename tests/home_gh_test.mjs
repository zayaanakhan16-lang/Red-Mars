import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage']});
for (const [w,h,name] of [[1440,900,'desktop'],[390,844,'mobile']]) {
  const p=await b.newPage(); await p.setViewport({width:w,height:h});
  const errs=[]; p.on('pageerror',e=>errs.push('PAGE '+String(e))); p.on('console',m=>{if(m.type()==='error') errs.push('CONSOLE '+m.text())});
  await p.goto('http://localhost:12001/red-mars/mars-crash.html',{waitUntil:'networkidle0',timeout:120000});
  await new Promise(r=>setTimeout(r,1800));
  console.log(name, await p.evaluate(()=>{const n=document.querySelector('#siteNav .siteGh'),f=document.querySelector('#siteFoot .siteGhFoot');return {nav:n?{href:n.href,visible:!!(n.offsetWidth||n.offsetHeight)}:null,foot:f?{href:f.href,visible:!!(f.offsetWidth||f.offsetHeight)}:null,site:document.getElementById('site')?.className}}),'errors',errs.slice(0,3));
  await p.screenshot({path:`/tmp/home-gh-${name}.png`});
  await p.close();
}
await b.close();
