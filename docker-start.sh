#!/bin/sh

# Start backend server in background
node dist/server/index.js &

# Start frontend server
npm start
