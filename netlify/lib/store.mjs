import { getStore } from '@netlify/blobs';
import { catalog } from '../../catalog.mjs';


export const bank = {
  bank_name: process.env.BANK_NAME || 'First City Monument Bank',
  account_name: process.env.BANK_ACCOUNT_NAME || 'As Accessories',
  account_number: process.env.BANK_ACCOUNT_NUMBER || '2007454151'
};

export const orderStore = getStore('as-accessories-orders');
export const json = (data, status=200) => new Response(JSON.stringify(data), { status, headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'} });
export const validEmail = email => /^\S+@\S+\.\S+$/.test(String(email||'').trim());
