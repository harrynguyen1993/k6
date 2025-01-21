import http from 'k6/http';
import { check, group, sleep } from 'k6';

/*
Scenario:
An online store wants to test the performance of its product search, checkout flow, and homepage under varying user loads.
*/

export const options = {
    stages: [
        { duration: '1m', target: 50 }, // ramp-up to 50 users
        { duration: '3m', target: 50 }, // sustain 50 users
        { duration: '1m', target: 0 },  // ramp-down
    ],
    thresholds: {
        http_req_duration: ['p(95)<500'], // 95% of requests should be <500ms
        http_req_failed: ['rate<0.01'],   // Less than 1% requests should fail
    },
};

export default function () {
    group('Homepage Load', () => {
        const res = http.get('https://example.com');
        check(res, { 'Homepage loaded': (r) => r.status === 200 });
        sleep(1);
    });

    group('Search Products', () => {
        const res = http.get('https://example.com/api/search?q=shoes');
        check(res, { 'Search successful': (r) => r.status === 200 });
        sleep(1);
    });

    group('Checkout', () => {
        const loginRes = http.post('https://example.com/api/login', { username: 'test', password: '123' });
        check(loginRes, { 'Login successful': (r) => r.status === 200 });

        const checkoutRes = http.post('https://example.com/api/checkout', { cartId: 123 });
        check(checkoutRes, { 'Checkout successful': (r) => r.status === 201 });
    });
}
