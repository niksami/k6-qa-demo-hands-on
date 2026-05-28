import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
  vus: 10,
  duration: '45s',
};

const BASE_URL = 'https://quickpizza.grafana.com';

export default function () {
  http.get(`${BASE_URL}/`);
  sleep(Math.random() * 1.5 + 0.5);
}
