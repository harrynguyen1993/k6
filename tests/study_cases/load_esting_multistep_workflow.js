import http from 'k6/http';
import { check, group, sleep } from 'k6';

export const options = {
    vus: 20,
    duration: '2m',
};

/*Scenario:
A healthcare app wants to test its multi-step workflow: login, view patient data, and submit forms. */
export default function () {
    group('User Workflow', () => {
        const loginRes = http.post('https://example.com/api/login', {
            username: 'doctor',
            password: 'secure',
        });
        check(loginRes, { 'Login successful': (r) => r.status === 200 });
        sleep(1);

        const patientRes = http.get('https://example.com/api/patients/123');
        check(patientRes, { 'Patient data loaded': (r) => r.status === 200 });
        sleep(1);

        const formRes = http.post('https://example.com/api/forms', { data: 'test' });
        check(formRes, { 'Form submitted': (r) => r.status === 201 });
    });
}
