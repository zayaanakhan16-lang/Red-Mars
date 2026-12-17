import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage']});
const p=await b.newPage(); await p.setViewport({width:1440,height:900});
await p.goto('http://localhost:12001/red-mars/mars-crash.html#game',{waitUntil:'networkidle0',timeout:120000});
await new Promise(r=>setTimeout(r,2000));
await p.evaluate(()=>document.getElementById('startBtn').click());
for (let i=0;i<16;i++) {
  await new Promise(r=>setTimeout(r,1000));
  console.log(i+1, await p.evaluate(()=>({pro:getComputedStyle(document.getElementById('prologue')).display, title:document.getElementById('proTitle')?.textContent, sub:document.getElementById('proSub')?.textContent, hud:document.getElementById('hud')?.innerText?.slice(0,40)})));
}
await b.close();
