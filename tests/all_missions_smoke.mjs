import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required']});
const levels=[
 ['01 Descent',0],['02 Surface',1],['03 Farm',2],['04 Rover',3],['05 Islamabad',4],['06 Appeal',5],
 ['07 Flight prep',6],['08 Asteroid',7],['09 Rescue',8],['10 Strip',9],['11 Launch',10],['12 EVA',11]
];
for (const [name,n] of levels) {
  const p=await b.newPage(); await p.setViewport({width:1280,height:800});
  const errs=[]; p.on('pageerror',e=>errs.push('PAGE '+String(e))); p.on('console',m=>{if(m.type()==='error') errs.push('CONSOLE '+m.text())});
  try {
    await p.goto(`http://localhost:12001/red-mars/mars-crash.html#game=${n}`,{waitUntil:'load',timeout:120000});
    await new Promise(r=>setTimeout(r,9000));
    const info=await p.evaluate(()=>({
      msg:document.getElementById('msg')?.classList.contains('hidden'),
      hud:document.getElementById('hud')?.className,
      phase:document.getElementById('hudPhase')?.textContent,
      body:document.body.className,
      title:document.title
    }));
    console.log(name, JSON.stringify(info), 'errors', errs.slice(0,3));
  } catch(e) { console.log(name,'FAIL',String(e),errs.slice(0,3)); }
  await p.close();
}
await b.close();
