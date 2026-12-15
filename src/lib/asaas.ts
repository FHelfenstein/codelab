import axios from 'axios';

const apiUrl = process.env.ASAAS_API_URL;
const apiKey = process.env.ASAAS_API_KEY;

if (!apiKey || !apiUrl) {
  throw new Error('ASAAS_API_KEY e ASAAS_API_URL devem ser definidos!');
}

export const asaasApi = axios.create({
  baseURL: apiUrl,
  headers: {
    access_token: apiKey,
  },
});
