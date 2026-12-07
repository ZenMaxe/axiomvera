import { test,expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('no automated WCAG A/AA violations on core public flows',async({page})=>{
  const failures=[];
  for(const path of ['./','packages/','packages/aether/','docs/','create-academy/']){
    await page.goto(path);
    if(path==='create-academy/')await expect(page.locator('#builder')).toBeVisible();
    const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    for(const item of result.violations)failures.push({path,id:item.id,impact:item.impact,targets:item.nodes.map(node=>node.target)});
  }
  expect(failures).toEqual([]);
});
