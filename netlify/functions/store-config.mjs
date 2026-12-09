import { bank, json } from '../lib/store.mjs';

export default async function handler(request) {
  if (request.method !== 'GET') return json({error:'Method not allowed.'},405);
  return json({bank,bank_transfer_configured:Boolean(bank.bank_name&&bank.account_name&&bank.account_number)});
}
