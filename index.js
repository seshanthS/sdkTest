/**
 * @format
 */

// Import crypto polyfill
import 'react-native-get-random-values';

// Setup Buffer global
import { Buffer } from 'buffer';
global.Buffer = Buffer;

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
