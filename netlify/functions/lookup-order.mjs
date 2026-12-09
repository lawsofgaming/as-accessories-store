import { json, orderStore, validEmail } from '../lib/store.mjs';

export default async function handler(request) {
  if (request.method !== 'GET') return json({error:'Method not allowed.'},405);
  const url=new URL(request.url);
  const reference=url.searchParams.get('reference')||'';
  const email=(url.searchParams.get('email')||'').trim().toLowerCase();
  if(!/^as_[A-Za-z0-9_-]{12,100}$/.test(reference)||!validEmail(email)) return json({error:'Enter your order reference and checkout email.'},400);
  const order=await orderStore.get(reference,{type:'json'});
  if(!order||order.email!==email) return json({error:'No order matched those details.'},404);
  return json({reference:order.reference,status:order.status,amount:order.amount,currency:order.currency,items:order.items,city:order.city,transfer_reference:order.transfer_reference||null,created_at:order.created_at});
}
