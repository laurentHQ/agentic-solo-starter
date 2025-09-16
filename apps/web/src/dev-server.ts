import http from 'node:http';
import { flag } from '@pkg/core';

const server = http.createServer((_req, res) => {
  const body = JSON.stringify({
    message: 'web placeholder',
    NEW_LOGIN: flag('NEW_LOGIN')
  });
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(body);
});

server.listen(5173, () => console.log('Web dev server on :5173'));
