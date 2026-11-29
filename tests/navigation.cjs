async function openModule(page,name){
 const nav=page.locator('.primary-nav');
 const shortcuts={Kawa:'coffee',Napoje:'coffee','Air Fryer':'fryer','Thermomix TM6':'thermomix'};
 const fixed={Kuchnia:/^(Kuchnia|Kitchen)$/,Kitchen:/^(Kuchnia|Kitchen)$/,Zakupy:/^(Zakupy|Shopping)$/,Shopping:/^(Zakupy|Shopping)$/,Użyteczne:/^(Użyteczne|Tools|Utilities)$/};
 if(shortcuts[name]){await nav.getByRole('button',{name:fixed.Kuchnia,exact:true}).click();await page.locator('[data-shortcut="'+shortcuts[name]+'"]').click();return;}
 await nav.getByRole('button',{name:fixed[name]||name,exact:true}).click();
}
module.exports={openModule};
