import { expect,test } from '@playwright/test';
import { readFile } from 'node:fs/promises';
const next=page=>page.getByRole('button',{name:'Next step'}).click();
const go=async(page,route)=>{
  const response=await page.goto(route); expect(response?.ok()).toBe(true);
  expect(new URL(page.url()).pathname).toContain('/axiomvera/');
};

async function checkLayout(page) {
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(()=>innerWidth)+1);
  await expect(page.locator('main')).toBeVisible();
  for(const image of await page.locator('img:not(form img)').filter({visible:true}).all()){
    await image.scrollIntoViewIfNeeded();
    await expect.poll(()=>image.evaluate(img=>img.complete && img.naturalWidth>0)).toBe(true);
    expect(await image.getAttribute('alt')).not.toBeNull();
  }
  await page.evaluate(()=>scrollTo(0,0));
}

test('discover Aether, keyboard onboarding, edit, export and import',async({page,context},info)=>{
  const outbound=[]; page.on('request',req=>{if(!req.url().startsWith('http://127.0.0.1:4328/'))outbound.push(req.url());});
  const pageErrors=[];page.on('pageerror',err=>pageErrors.push(err.message));
  await go(page,'./');
  await expect(page.getByRole('heading',{level:1})).toHaveText('Build knowledge.Engineer mastery.');
  await page.keyboard.press('Tab'); await expect(page.getByRole('link',{name:'Skip to content'})).toBeFocused();
  await checkLayout(page); await page.screenshot({path:info.outputPath('home.png')});
  await page.getByRole('link',{name:'Explore packages'}).click();
  await page.getByRole('link',{name:'Aether Engineering Academy',exact:true}).click();
  await expect(page.getByRole('heading',{level:1})).toHaveText('Aether Engineering Academy');
  await checkLayout(page);await page.screenshot({path:info.outputPath('aether.png')});
  await page.getByRole('link',{name:'Start this academy'}).click();
  await expect(page.getByRole('heading',{name:'Let’s find your starting point.'})).toBeVisible();
  await page.getByRole('radio',{name:'I’m an experienced engineer'}).check();
  await page.getByLabel('Existing skills').fill('.NET backend; tests and SQL');
  await next(page); await expect(page.getByRole('heading',{name:'Your learning goals'})).toBeFocused();
  await page.getByLabel('Target domains').fill('Go, distributed systems'); await next(page);
  await expect(page.getByRole('radio',{name:'Use a package'})).toBeChecked();
  await expect(page.getByRole('radio',{name:/Aether Engineering Academy/})).toBeChecked();
  await expect(page.getByLabel('Project scenario')).toHaveValue('package');
  await next(page);
  await page.getByLabel('Operating system').fill('macOS');
  await page.getByLabel('Lab strategy').selectOption('local');
  await expect(page.getByLabel('Remote lab availability')).toBeHidden();
  await next(page); await page.getByLabel('Mentor access').selectOption('local'); await next(page);
  await expect(page.getByRole('heading',{name:'Your academy configuration is ready.'})).toBeFocused();
  await expect(page.locator('#builder-summary')).toContainText('Use Aether Engineering Academy');
  await expect(page.getByRole('link',{name:'Read the AI integration guides'})).toHaveAttribute('href','/axiomvera/docs/integrations/');
  await expect(page.locator('#bootstrap-output')).toHaveValue(/Do not re-ask answered questions/);
  await page.getByRole('button',{name:'1 Learner'}).click();
  await page.getByLabel('Learning language').fill('English and French');
  await page.getByRole('button',{name:'6 Review'}).click();
  await expect(page.locator('#bootstrap-output')).toHaveValue(/packages\/aether\/package\.yaml/);
  await expect(page.locator('#bootstrap-output')).toHaveValue(/English and French/);
  await checkLayout(page); await page.screenshot({path:info.outputPath('review.png')});
  await context.grantPermissions(['clipboard-read','clipboard-write']);
  await page.getByRole('button',{name:'Copy bootstrap prompt'}).click();
  await expect(page.locator('#builder-notice')).toHaveText('Bootstrap prompt copied.');
  expect(await page.evaluate(()=>navigator.clipboard.readText())).toContain('framework/ACADEMY_DESIGN.md');
  const pending=page.waitForEvent('download');
  await page.getByRole('button',{name:'Download configuration'}).click();
  const download=await pending, binary=await readFile(await download.path());
  expect(download.suggestedFilename()).toBe('axiomvera-academy.json');
  const config=JSON.parse(binary.toString());
  expect(config).toMatchObject({initialization_status:'not_initialized',academy:{mode:'package',package:{id:'aether',version:'0.1.0'}},laboratory:{strategy:'local',os:'macOS'},learner:{language:'English and French'}});
  await go(page,'create-academy/');
  await expect(page.getByRole('heading',{name:'Let’s find your starting point.'})).toBeVisible();
  await page.locator('#import-config').setInputFiles({name:'config.json',mimeType:'application/json',buffer:binary});
  await expect(page.getByRole('heading',{name:'Your academy configuration is ready.'})).toBeVisible();
  await expect(page.locator('#json-output')).toContainText('English and French');
  expect(outbound).toEqual([]);expect(pageErrors).toEqual([]);
});

test('custom onboarding, validation, conditional remote fields, save/reset and bad import',async({page},info)=>{
  await go(page,'create-academy/');
  await page.getByLabel('Learning language').fill(''); await next(page);
  await expect(page.getByRole('alert')).toContainText('Enter a learning language');
  await expect(page.getByLabel('Learning language')).toBeFocused();
  await page.screenshot({path:info.outputPath('validation.png')});
  await page.getByLabel('Learning language').fill('English');
  await page.getByLabel('Save draft in this browser').check();
  await next(page);await next(page);
  await expect(page.getByRole('radio',{name:'Custom academy'})).toBeChecked();
  await expect(page.getByRole('group',{name:'Available packages'})).toBeHidden();
  await page.getByRole('radio',{name:'Use a package'}).check(); await next(page);
  await expect(page.getByRole('alert')).toContainText('Choose an available package');
  await page.getByRole('radio',{name:/Aether Engineering Academy/}).check();
  await page.getByLabel('Project scenario').selectOption('package');
  await page.getByRole('radio',{name:'Custom academy'}).check();
  await expect(page.getByLabel('Project scenario')).toHaveValue('generate');
  await page.getByLabel('Project scenario').selectOption('own'); await next(page);
  await expect(page.getByRole('alert')).toContainText('Describe your project');
  await page.getByLabel('Project details').fill('Study retry and non-destructive failure in a toy compiler harness.');
  await next(page);await page.getByLabel('Lab strategy').selectOption('remote');
  await page.getByLabel('Remote lab availability').fill('Authorized Linux lab; no identifiers.');
  await page.reload();await expect(page.getByLabel('Remote lab availability')).toHaveValue('Authorized Linux lab; no identifiers.');
  await next(page);await page.getByLabel('Mentor access').selectOption('chat');await next(page);
  await expect(page.locator('#agent-setup')).toContainText('sanitized snapshot');
  await expect(page.locator('#json-output')).toContainText('"storage": "local"');
  await page.locator('#import-config').setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{}')});
  await expect(page.locator('#builder-notice')).toHaveText('Unsupported configuration or framework version.');
  await expect(page.locator('#json-output')).toContainText('Authorized Linux lab');
  page.once('dialog', dialog=>dialog.accept());await page.getByRole('button',{name:'Reset answers and draft'}).click();
  await expect(page.getByRole('heading',{name:'Let’s find your starting point.'})).toBeVisible();
  expect(await page.evaluate(()=>localStorage.getItem('axiomvera.builder.0.1'))).toBeNull();
});

test('corrupt and stale drafts recover without silent package substitutions',async({page})=>{
  await go(page,'create-academy/');
  await page.evaluate(()=>localStorage.setItem('axiomvera.builder.0.1','['));
  await page.reload();
  await expect(page.getByRole('heading',{name:'Let’s find your starting point.'})).toBeVisible();
  await expect(page.locator('#builder-notice')).toContainText('Saved drafts are unavailable');
  await page.evaluate(()=>localStorage.setItem('axiomvera.builder.0.1',JSON.stringify({step:6,furthest:6,packageVersion:'0.0.1',answers:{mode:'package',package_id:'aether',scenario:'package'}})));
  await page.reload();
  await expect(page.getByRole('heading',{name:'Your academy and project'})).toBeVisible();
  await expect(page.locator('#builder-notice')).toContainText('saved package version is no longer available');
  await expect(page.getByRole('radio',{name:/Aether Engineering Academy/})).not.toBeChecked();
  await next(page);await expect(page.getByRole('alert')).toContainText('Choose an available package');
});

test('credential-like answers stop persistence and preserve no stale draft',async({page})=>{
  await go(page,'create-academy/');
  await page.getByLabel('Save draft in this browser').check();
  await expect(page.getByLabel('Save draft in this browser')).toBeChecked();
  await page.getByLabel('Existing skills').fill('-----BEGIN OPENSSH PRIVATE KEY-----');
  await expect(page.getByLabel('Save draft in this browser')).not.toBeChecked();
  await expect(page.locator('#builder-notice')).toContainText('previous draft was cleared');
  expect(await page.evaluate(()=>localStorage.getItem('axiomvera.builder.0.1'))).toBeNull();
  await next(page);
  await expect(page.getByRole('alert')).toContainText('credential');
});

test('review puts the mentor handoff before editable answers',async({page})=>{
  await go(page,'create-academy/?package=aether');
  for(let step=1;step<=5;step++)await next(page);
  const review=page.locator('[data-step="6"]');
  await expect(review.getByRole('heading',{name:'Your academy configuration is ready.'})).toBeFocused();
  await expect(review.getByRole('link',{name:'Get your private copy'})).toHaveAttribute('href','/axiomvera/getting-started/#private-copy');
  await expect(review.getByRole('button',{name:'Copy bootstrap prompt'})).toBeVisible();
  await expect(review.getByText('Review your answers',{exact:true})).toBeVisible();
  await expect(review.locator('#builder-summary')).toBeHidden();
  await review.getByText('Review your answers',{exact:true}).click();
  await expect(review.locator('#builder-summary')).toContainText('Use Aether Engineering Academy');
});

test('existing chat-only learners keep their repository and Builder fits 320px',async({page})=>{
  await page.setViewportSize({width:320,height:820});
  await go(page,'create-academy/');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
  for(let step=1;step<=4;step++)await next(page);
  await page.getByLabel('Mentor access').selectOption('chat');
  await page.getByLabel('Starting repository').selectOption('existing');
  await next(page);
  await expect(page.getByRole('link',{name:'Get your private copy'})).toBeHidden();
  await expect(page.locator('#existing-copy')).toBeVisible();
  await expect(page.locator('#agent-setup')).toContainText('sanitized snapshot');
});

test('using a package selects its project until the learner chooses otherwise',async({page})=>{
  await go(page,'create-academy/'); await next(page); await next(page);
  await page.getByRole('radio',{name:'Use a package'}).check();
  await page.getByRole('radio',{name:/Aether Engineering Academy/}).check();
  await expect(page.getByLabel('Project scenario')).toHaveValue('package');
  await page.getByLabel('Project scenario').selectOption('generate');
  await page.getByRole('radio',{name:'Custom academy'}).check();
  await page.getByRole('radio',{name:'Use a package'}).check();
  await expect(page.getByLabel('Project scenario')).toHaveValue('generate');
});

test('catalog uses one package link per card',async({page})=>{
  await go(page,'packages/');
  await expect(page.locator('.package-card').first().getByRole('link')).toHaveCount(1);
});

test('setup help preserves unsaved Builder answers',async({page})=>{
  await go(page,'create-academy/');
  await page.getByLabel('Learning language').fill('English and French');
  for(let step=1;step<=5;step++)await next(page);
  for(const name of ['Get your private copy','Read the AI integration guides']){
    const popup=page.waitForEvent('popup',{timeout:3500});
    await page.getByRole('link',{name}).click();
    const guide=await popup;
    await expect(guide.locator('h1')).toBeVisible();
    await guide.close();
    await expect(page.locator('#bootstrap-output')).toHaveValue(/English and French/);
    expect(await page.evaluate(()=>localStorage.getItem('axiomvera.builder.0.1'))).toBeNull();
  }
});

test('native experience choice survives export and advanced details stay optional',async({page,context})=>{
  await go(page,'create-academy/?package=aether');
  const choices=page.getByRole('group',{name:'Experience level'});
  await choices.getByRole('radio',{name:'I already build software'}).check();
  for(let step=1;step<=5;step++)await next(page);
  const review=page.locator('[data-step="6"]');
  await expect(review.locator('#bootstrap-output')).toBeHidden();
  await expect(review.locator('#json-output')).toBeHidden();
  await expect(review.getByText('12 course units / 6 milestones')).toBeVisible();
  await context.grantPermissions(['clipboard-read','clipboard-write']);
  await review.getByRole('button',{name:'Copy bootstrap prompt'}).click();
  await expect(page.locator('#builder-notice')).toHaveText('Bootstrap prompt copied.');
  const prompt=await page.evaluate(()=>navigator.clipboard.readText());
  expect(prompt).toContain('"experience": "some experience"');
  await review.getByText('Inspect structured configuration',{exact:true}).click();
  await review.getByRole('button',{name:'Copy configuration JSON'}).click();
  await expect(review.getByRole('status').filter({hasText:'Configuration JSON copied.'})).toBeInViewport();
  const config=JSON.parse(await page.evaluate(()=>navigator.clipboard.readText()));
  expect(config).toMatchObject({initialization_status:'not_initialized',learner:{experience:'some experience'},academy:{package:{id:'aether'}}});
});


test('Aether uses the phone illustration and keeps planned milestones readable',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await go(page,'packages/aether/');
  await expect.poll(()=>page.locator('picture img').evaluate(img=>img.complete && img.naturalWidth>0 && img.currentSrc.endsWith('/hero-mobile.svg'))).toBe(true);
  await expect(page.getByText('Simulated multi-region recovery:',{exact:true})).toBeVisible();
  await expect(page.locator('img[src$="/learning-journey.svg"]')).toBeHidden();
  await page.setViewportSize({width:1440,height:900});
  await expect.poll(()=>page.locator('picture img').evaluate(img=>img.complete && img.naturalWidth>0 && img.currentSrc.endsWith('/hero.svg'))).toBe(true);
  await expect(page.locator('img[src$="/learning-journey.svg"]')).toBeVisible();
});
