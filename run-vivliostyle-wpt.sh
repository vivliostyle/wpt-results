#!/bin/sh
# Kept for compatibility. Use ./wpt instead (see README.md).
exec "$(dirname "$0")/wpt" "${1:-canary}" "${2:-stable}"
