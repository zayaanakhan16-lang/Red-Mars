import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage']});
const p=await b.newPage(); await p.setViewport({width:1440,height:900});
for (const hash of ['#gameplay','#models-code','#creators']) {
  await p.goto('https://red-mars.vercel.app/red-mars/mars-crash.html'+hash,{waitUntil:'networkidle0',timeout:120000});
  await new Promise(r=>setTimeout(r,1200));
  console.log(hash, await p.evaluate(()=>({title:document.title, page:document.querySelector('.tab.on')?.innerText||null, hash:location.hash, scrollY:scrollY})));
}
await b.close();
