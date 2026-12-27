import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try {
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(process.env.ARCADE_URL||'http://127.0.0.1:8080/',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>document.querySelector('#enter')?.textContent.includes('MULTIVERSE')&&!document.querySelector('#enter').disabled,{},{timeout:60000});
 assert.ok(await page.locator('#catalog .game-card').count()>=49);
 await page.locator('#enter').click();
 await page.waitForFunction(()=>getComputedStyle(document.querySelector('#menu')).display==='none');
 await page.waitForTimeout(1000);
 await page.evaluate(()=>document.exitPointerLock?.());
 await page.waitForFunction(()=>!document.pointerLockElement);
 await page.locator('#browse').click();
 await page.waitForFunction(()=>getComputedStyle(document.querySelector('#menu')).display!=='none');
 for(const name of ['THE NAMELESS ABYSS','NEON DREAMS','THE BLACK CATHEDRAL','THE OVERLOOK','MIDNIGHT HIGHWAY','THE ASYLUM','THE LAST STATION','THE CURSED VILLAGE']){
  await page.locator('.world-picker').filter({hasText:'Explorar un mundo directamente'}).evaluate(el=>el.open=true);
  await page.getByRole('button',{name:new RegExp('^'+name,'i')}).first().click();
  await page.waitForTimeout(350);
  await page.keyboard.press('h');
  await page.waitForTimeout(350);
  await page.evaluate(()=>document.exitPointerLock?.());
 await page.waitForFunction(()=>!document.pointerLockElement);
 await page.locator('#browse').click();
 }
 assert.deepEqual(errors,[]);
 console.log('PASS: boot, catalog, eight direct world accesses, hub return, no uncaught page errors');
} finally {await browser.close();}
