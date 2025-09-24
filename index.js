/**
 * @format
 */

// Import crypto polyfill - MUST be first
import 'react-native-get-random-values';

// Setup crypto polyfill
import crypto from 'react-native-crypto';
global.crypto = crypto;

// Setup Buffer global
import { Buffer } from 'buffer';
global.Buffer = Buffer;

// Setup process global (needed by some crypto libraries)
import process from 'process';
global.process = process;

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
