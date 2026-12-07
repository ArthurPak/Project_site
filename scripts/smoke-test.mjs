import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
const server = spawn('npm', ['run','preview','--','--host','127.0.0.1','--port','4173','--strictPort'], {stdio:'inherit'});
let browser;
try {
  const url='http://127.0.0.1:4173/Project_site/';
  let ready=false;
  for(let i=0;i<60;i++){try{if((await fetch(url)).ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,500));}
  if(!ready)throw new Error('Preview server unavailable');
  browser=await chromium.launch({headless:true});
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('https://**/*',route=>route.abort());
  await page.goto(url,{waitUntil:'domcontentloaded'});
  for(const id of ['hero','audience','results','services','contact']) await page.locator('#'+id).waitFor({state:'visible',timeout:10000});
  await page.getByRole('link',{name:'Сравнить форматы работы'}).click();
  await page.waitForURL(/#services$/);
  if(errors.length)throw new Error(errors.join('\n'));
  console.log('Browser smoke test passed');
}finally{await browser?.close();server.kill();}
