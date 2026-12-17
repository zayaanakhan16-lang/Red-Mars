import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage']});
for (const [w,h,name] of [[1440,900,'desk'],[390,844,'mob']]) {
  const p=await b.newPage(); await p.setViewport({width:w,height:h,isMobile:w<500,hasTouch:w<500});
  const errs=[]; p.on('pageerror',e=>errs.push('PAGE '+String(e))); p.on('console',m=>{if(m.type()==='error') errs.push('CONSOLE '+m.text())});
  await p.goto('http://localhost:12001/red-mars/mars-crash.html#game',{waitUntil:'networkidle0',timeout:120000});
  await new Promise(r=>setTimeout(r,2500));
  await p.evaluate(()=>document.getElementById('startBtn').click());
  await new Promise(r=>setTimeout(r,1200));
  await p.evaluate(()=>document.getElementById('proSkip').click());
  await new Promise(r=>setTimeout(r,3500));
  console.log(name, await p.evaluate(()=>({pro:getComputedStyle(document.getElementById('prologue')).display, hud:document.getElementById('hud')?.innerText?.slice(0,80), logo:document.querySelector('.tPatch')?.naturalWidth})), 'errors', errs.slice(0,4));
  await p.screenshot({path:`/tmp/final-${name}.png`});
  await p.close();
}
await b.close();
