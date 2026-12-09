import { json, orderStore, validEmail } from '../lib/store.mjs';

export default async function handler(request) {
  if (request.method !== 'POST') return json({error:'Method not allowed.'},405);
  try {
    const form=await request.json();
    const reference=String(form.reference||'');
    const email=String(form.email||'').trim().toLowerCase();
    const transferReference=String(form.transfer_reference||'').trim().slice(0,100);
    if(!/^as_[A-Za-z0-9_-]{12,100}$/.test(reference)||!validEmail(email)||!transferReference) return json({error:'Enter the order reference, checkout email, and transfer reference.'},400);
    const order=await orderStore.get(reference,{type:'json'});
    if(!order||order.email!==email) return json({error:'We could not find an order with those details.'},404);
    if(order.status==='paid') return json({error:'This order has already been marked paid.'},409);
    order.transfer_reference=transferReference;
    order.status='transfer_submitted';
    order.transfer_submitted_at=new Date().toISOString();
    await orderStore.setJSON(reference,order);
    return json({reference,status:order.status});
  } catch(error) {
    return json({error:error instanceof SyntaxError?'Invalid transfer details.':error.message||'Could not record transfer reference.'},400);
  }
}
