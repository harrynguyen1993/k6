# Install
brew install node
brew install k6

# Run example scrip
K6_BROWSER_HEADLESS=false k6 run tests/browser_k6.js
k6 run --env env=dev --env test_mode=load tests/suite1.js
k6 run --env env=dev --env test_mode=load --summary-export=output.json tests/suite1.js

# Testing api example 
https://test-api.k6.io/

# Testing api example 
my_project/
├── config/                     # Config files for different environments
│   ├── dev_config.js
│   ├── staging_config.js
│   └── prod_config.js
├── src/                        # Source code
│   └── utils/
│       └── get_config.js       # Configuration loader
├── tests/                      # Test cases
│   ├── suite1.js               # Example test file
└── package.json                # Dependencies
