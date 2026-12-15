import axios from 'axios';

export const apiUrl = process.env.VIA_CEP_URL || 'https://viacep.com.br/ws';

console.log('API VIA CEP: ', apiUrl);

/*
if (!apiUrl) {
  throw new Error('VIA_CEP_URL precisa ser definida');
}
  */

export const viacepApi = axios.create({
  baseURL: apiUrl,
});
