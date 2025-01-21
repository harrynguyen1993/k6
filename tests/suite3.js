import http from 'k6/http';
import { check } from 'k6';

// Define the test options with 5 scenarios
export const options = {
  scenarios: {
    scenario1: {
      executor: 'constant-arrival-rate',  // Constant arrival rate executor
      duration: '30s',                    // Run for 30 seconds
      preAllocatedVUs: 50,                // Allocate 50 VUs
      rate: 50,                           // 50 requests per second
      timeUnit: '1s',                     // 1 second per time unit
      exec: 'my_test_function',           // Function to execute for each iteration
    },
    scenario2: {
      executor: 'ramping-arrival-rate',   // Ramping arrival rate executor
      startRate: 10,                      // Start at 10 requests per second
      timeUnit: '1s',                     // Time unit for rate calculation
      stages: [
        { duration: '10s', target: 100 }, // Ramp up to 100 requests per second over 10 seconds
        { duration: '10s', target: 100 }, // Hold steady at 100 requests per second for 10 seconds
      ],
      exec: 'my_test_function',
    },
    scenario3: {
      executor: 'virtual-users',          // Virtual users executor
      vus: 20,                            // Use 20 virtual users
      duration: '1m',                     // Run for 1 minute
      exec: 'my_test_function',
    },
    scenario4: {
      executor: 'constant-vus',           // Constant VUs executor
      vus: 10,                            // 10 virtual users
      duration: '20s',                    // Run for 20 seconds
      exec: 'my_test_function',
    },
    scenario5: {
      executor: 'per-vu-iterations',      // Per VU iterations executor
      vus: 5,                             // 5 virtual users
      iterations: 10,                     // Each VU will perform 10 iterations
      exec: 'my_test_function',
    },
  },
};

// Define the test function that will be executed by all scenarios
export function scenario1() {
  let res = http.get('https://example.com');
  check(res, {
    'is status 200': (r) => r.status === 200,  // Check if the status is 200
  });
}

export function scenario2() {
  let res = http.get('https://example.com');
  check(res, {
    'is status 200': (r) => r.status === 200,  // Check if the status is 200
  });
}

export function scenario3() {
  let res = http.get('https://example.com');
  check(res, {
    'is status 200': (r) => r.status === 200,  // Check if the status is 200
  });
}

export function scenario4() {
  let res = http.get('https://example.com');
  check(res, {
    'is status 200': (r) => r.status === 200,  // Check if the status is 200
  });
}

export function scenario5() {
  let res = http.get('https://example.com');
  check(res, {
    'is status 200': (r) => r.status === 200,  // Check if the status is 200
  });
}
