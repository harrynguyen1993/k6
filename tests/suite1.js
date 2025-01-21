import http from 'k6/http';
import { check } from 'k6';
import { sleep } from 'k6';
import { getConfig } from '/Users/dm-thanh-luan.nguyen/Performance Testing/K6/sbc/src/utils/get_config.js';
import { htmlReport } from    "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
1


let { config, test_mode } = getConfig();
const { base_url, test_data, stages } = config;
const currentModeConfig = stages[test_mode] || stages.smoke;
export let options = {
    vus: currentModeConfig.vus || 1,
    stages: currentModeConfig.stages || [],
    thresholds: {
        http_req_failed: [{ threshold: 'rate<0.01', abortOnFail: true }], // http errors should be less than 1%, otherwise abort the test
        http_req_duration: ['p(99)<4000'], // 99% of requests should be below 1s
      },
};


export function setup() {
    console.log('Setting up test environment...');
    // Example of setting up test data or variables before the tests
    const testData = {
        users: [{ id: 1, username: "test_user", password: "password123" }],
        base_url: "https://test.api.com"
    };
    return testData; // Return the data which can be used in the default function
}

// Teardown function to clean up after tests
export function teardown(data) {
    console.log('Tearing down test environment...');
    console.log('Test data:', data); // You can log or process data received from the setup function
    // You can perform cleanup tasks like clearing the database or sending reports
}

export default function (data) {
    console.log('Running test with data:', data);
    // Get random user and product for each request
    const user = test_data.users[Math.floor(Math.random() * test_data.users.length)];
    const product = test_data.products[Math.floor(Math.random() * test_data.products.length)];

    // Login request
    const loginRes = http.get(base_url + '/public/crocodiles/', {});
    console.log(loginRes.body)
    check(loginRes, { 'Login successful': (r) => r.status === 200 });
    // Simulate a pause between requests
    sleep(1);
}

export function handleSummary(data) {
  return {
  'TestSummaryReport.html': htmlReport(data, { debug: true })};
   }