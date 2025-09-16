import { flag } from '../src/flags';

process.env.FLAG_NEW_LOGIN = '1';
console.log('flag NEW_LOGIN =', flag('NEW_LOGIN') ? 'ON' : 'OFF');
