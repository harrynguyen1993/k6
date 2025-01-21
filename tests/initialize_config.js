import { getConfig } from '../src/utils/get_config.js';

// Function to initialize the configuration dynamically
export function initializeConfig() {
    // Load the config dynamically based on the environment variable
    let { config, test_mode } = getConfig();

    console.log(`Base URL for current environment: ${config.base_url}`);
    console.log('Stages for the current test mode:', test_mode);

    // Destructure the config for base_url, test_data, and stages
    const { base_url, test_data, stages } = config;

    // Ensure that the config is printed for debugging
    console.log("Configuration:", config);

    // Fetch the stages for the current test_mode dynamically
    const currentModeConfig = stages[test_mode] || stages.smoke; // Default to smoke if not found

    console.log("Current Mode Config:", currentModeConfig);
    return { config, currentModeConfig};  // Return the config, test_mode, and options
}
