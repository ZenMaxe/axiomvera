import { test,expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('no automated WCAG A/AA violations on core public flows',async({page})=>{
  const failures=[];
  for(const path of ['./','packages/','packages/aether/','docs/','getting-started/','contributing/','404.html','create-academy/']){
    await page.goto(path);
    if(path==='create-academy/')await expect(page.locator('#builder')).toBeVisible();
    const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    for(const item of result.violations)failures.push({path,id:item.id,impact:item.impact,targets:item.nodes.map(node=>node.target)});
  }
  for(let i=0;i<5;i++)await page.getByRole('button',{name:'Next step'}).click();
  await expect(page.getByRole('heading',{name:'Your academy configuration is ready.'})).toBeFocused();
  const review=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
  for(const item of review.violations)failures.push({path:'Builder review',id:item.id,impact:item.impact,targets:item.nodes.map(node=>node.target)});
  expect(failures).toEqual([]);
});
