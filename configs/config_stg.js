const stages_smoke = [
    { duration: '1m', target: 1 } // 1 user for 1 minute
];

const stages_load = [
    { duration: '2m', target: 30 }, // simulate ramp-up of traffic from 1 to 30 users over 2 minutes.
    { duration: '2m', target: 30 }, // stay at 30 users for 2 minutes
    { duration: '2m', target: 0 }   // ramp-down to 0 users
];

const stages_stress = [
    { duration: '2m', target: 20 },  // below normal load
    { duration: '2m', target: 20 },
    { duration: '2m', target: 50 },  // around normal load
    { duration: '5m', target: 50 },
    { duration: '2m', target: 120 }, // ramping out to breaking point
    { duration: '5m', target: 120 },
    { duration: '2m', target: 200 }, // beyond the breaking point
    { duration: '5m', target: 200 },
    { duration: '5m', target: 0 }    // scale down. Recovery stage.
];

const stages_soak = [
    { duration: '2m', target: 25 },  // ramp up to 25 users (80% of normal capacity)
    { duration: '3h56m', target: 25 }, // stay at 25 for ~4 hours
    { duration: '2m', target: 0 }    // scale down (optional)
];

// Define the overall configuration for different test types (smoke, load, stress, soak)
export const config_stg = {
    base_url: "https://test-api.k6.io",  // Base URL for the tests

    test_data: {
        users: [{ id: 1, username: "test_user1", password: "password123" }],
        products: [{ id: 101, name: "Test Product A", price: 29.99 }]
    },
    stages: {
        smoke: {
            vus: 1,                      // Virtual Users for smoke testing
            duration: "1m",               // Test duration for smoke testing
            stages: stages_smoke         // The stages for smoke testing
        },

        load: {
            vus: 10,                     // Virtual Users for load testing
            duration: "30s",              // Test duration for load testing
            stages: stages_load          // The stages for load testing
        },

        stress: {
            vus: 50,                     // Virtual Users for stress testing
            duration: "1m",               // Test duration for stress testing
            stages: stages_stress        // The stages for stress testing
        },

        soak: {
            vus: 5,                      // Virtual Users for soak testing
            duration: "1h",               // Test duration for soak testing
            stages: stages_soak          // The stages for soak testing
        }
    }
};
