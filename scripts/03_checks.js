import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 10,
  duration: '45s',
};

const BASE_URL = 'https://quickpizza.grafana.com';

export default function () {
  const res = http.get(`${BASE_URL}/`);

  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 1200ms': (r) => r.timings.duration < 1200,
    'content-type is html': (r) =>
      (r.headers['Content-Type'] || '').includes('text/html'),
  });

  sleep(1);
}
