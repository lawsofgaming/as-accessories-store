import { catalog, json } from '../lib/store.mjs';

export default async function handler(request) {
  if (request.method !== 'GET') return json({error:'Method not allowed.'},405);
  return json(catalog);
}
