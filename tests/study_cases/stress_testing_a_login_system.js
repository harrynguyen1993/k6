import http from 'k6/http';
import { check } from 'k6';

export const options = {
    stages: [
        { duration: '1m', target: 50 },   // below normal load
        { duration: '2m', target: 200 }, // around normal load
        { duration: '2m', target: 500 }, // beyond breaking point
        { duration: '1m', target: 0 },   // ramp-down
    ],
};

export default function () {
    const payload = JSON.stringify({ username: 'user', password: 'pass' });
    const params = { headers: { 'Content-Type': 'application/json' } };

    const res = http.post('https://example.com/api/login', payload, params);
    check(res, { 'Login successful': (r) => r.status === 200 });
}
