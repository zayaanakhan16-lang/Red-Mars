import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage']});
const p=await b.newPage(); await p.setViewport({width:1280,height:800});
const errs=[]; p.on('pageerror',e=>errs.push('PAGE '+String(e))); p.on('console',m=>{if(m.type()==='error') errs.push('CONSOLE '+m.text())});
await p.goto('http://localhost:12001/red-mars/mars-crash.html#game=11',{waitUntil:'load',timeout:120000});
await new Promise(r=>setTimeout(r,12000));
console.log(await p.evaluate(()=>({msg:document.getElementById('msg')?.classList.contains('hidden'),hud:document.getElementById('hud')?.className,phase:document.getElementById('hudPhase')?.textContent,body:document.body.className})),errs.slice(0,3));
await p.screenshot({path:'/tmp/mission12.png'});
await b.close();
