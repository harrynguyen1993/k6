import http from 'k6/http';
import { check } from 'k6';
import { SharedArray } from 'k6/data';

/*A SaaS platform wants to test multiple endpoints with dynamic user data loaded from a file.*/
const users = new SharedArray('users', function () {
    return JSON.parse(open('./users.json'));
});

export const options = {
    vus: 10,
    duration: '1m',
};

export default function () {
    const user = users[Math.floor(Math.random() * users.length)];
    const payload = JSON.stringify({ username: user.username, password: user.password });
    const params = { headers: { 'Content-Type': 'application/json' } };

    const res = http.post('https://example.com/api/login', payload, params);
    check(res, { 'Login successful': (r) => r.status === 200 });
}
