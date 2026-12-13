#!/usr/bin/env bash
cd "$(dirname "$0")"
echo "Starting MCA TECHFEST 2027 at http://localhost:8000"
python3 -m http.server 8000
