#!/bin/bash
# File helper script to work around VS Code tool issues

case "$1" in
    "read")
        cat "$2"
        ;;
    "write")
        cat > "$2"
        ;;
    "backup")
        cp "$2" "$2.backup"
        ;;
    *)
        echo "Usage: $0 {read|write|backup} filename"
        exit 1
        ;;
esac
