import axios from 'axios';

const apiUrl = process.env.VIA_CEP_URL;

if (!apiUrl) {
  throw new Error('VIA_CEP_URL precisa ser definida');
}

export const viacepApi = axios.create({
  baseURL: apiUrl,
});
