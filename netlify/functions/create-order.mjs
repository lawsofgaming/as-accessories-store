import { randomUUID } from 'node:crypto';
import { catalog, json, orderStore, validEmail } from '../lib/store.mjs';

export default async function handler(request) {
  if (request.method !== 'POST') return json({error:'Method not allowed.'},405);
  try {
    const form=await request.json();
    const email=String(form.email||'').trim().toLowerCase();
    const name=String(form.name||'').trim().slice(0,120), phone=String(form.phone||'').trim().slice(0,40);
    const address=String(form.address||'').trim().slice(0,250), city=String(form.city||'').trim().slice(0,100);
    const country=String(form.country||'Nigeria').trim().slice(0,100), note=String(form.note||'').trim().slice(0,500);
    const items=Array.isArray(form.items)?form.items:[];
    if(!validEmail(email)||!name||!phone||!address||!city||items.length<1||items.length>30) return json({error:'Complete all required contact and delivery details.'},400);
    const orderItems=[]; let total=0;
    for(const item of items){
      const product=catalog.find(p=>p.id===String(item.id));
      const size=String(item.size||'');
      const quantity=Math.max(1,Math.min(20,Number(item.quantity)||1));
      const price=product?.sizes[size];
      if(!price) return json({error:'A selected product or size has no online price. Remove it from your bag and try again.'},400);
      total+=price*quantity;
      orderItems.push({id:product.id,name:product.name,size,quantity,unit_price:price,line_total:price*quantity});
    }
    const reference=`as_${randomUUID().replaceAll('-','')}`;
    const order={reference,status:'awaiting_transfer',currency:'NGN',amount:total,email,name,phone,address,city,country,note,items:orderItems,created_at:new Date().toISOString()};
    await orderStore.setJSON(reference,order);
    return json({reference,status:order.status,amount:total,currency:'NGN'},201);
  } catch(error) {
    return json({error:error instanceof SyntaxError?'Invalid checkout details.':error.message||'Could not start checkout.'},400);
  }
}
