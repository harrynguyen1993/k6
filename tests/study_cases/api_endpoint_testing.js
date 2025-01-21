import http from 'k6/http';
import { check, sleep } from 'k6';
/*
Scenario:
A company wants to ensure its API can handle concurrent requests while maintaining low latency and reliability.
*/
export const options = {
    stages: [
        { duration: '2m', target: 100 }, // ramp-up to 100 users
        { duration: '3m', target: 100 }, // sustain 100 users
        { duration: '2m', target: 0 },   // ramp-down
    ],
    thresholds: {
        http_req_duration: ['p(95)<300'], // 95% of requests should complete within 300ms
        http_req_failed: ['rate<0.02'],   // Less than 2% requests should fail
    },
};

export default function () {
    const res = http.get('https://api.example.com/v1/resource');
    check(res, {
        'status is 200': (r) => r.status === 200,
        'response time < 300ms': (r) => r.timings.duration < 300,
    });
    sleep(1);
}
