// src/utils/get_config.js
import { config_dev } from '../../configs/config_dev.js';
import { config_stg } from '../../configs/config_stg.js';
import { config_prod } from '../../configs/config_prod.js';

export function getConfig() {
    const env = __ENV.env || 'dev'; // Default to 'dev' if no environment is provided
    let config;

    switch (env) {
        case 'dev':
            config = config_dev;
            break;
        case 'stg':
            config = config_stg;
            break;
        case 'prod':
            config = config_prod;
            break;
        default:
            console.error('Unknown environment');
            exit(1);
    }

    const test_mode = __ENV.test_mode || 'smoke'; // Default to 'smoke'
    return { config, test_mode };
}
