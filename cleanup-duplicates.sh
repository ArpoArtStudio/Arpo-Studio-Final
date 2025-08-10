#!/bin/bash
# Clean up duplicate global chat button files

cd /Users/mac/Downloads/11111111/components

# Remove duplicate files
if [ -f "global-chat-button-new.tsx" ]; then
    rm global-chat-button-new.tsx
    echo "Removed global-chat-button-new.tsx"
fi

if [ -f "global-chat-button-fixed.tsx" ]; then
    rm global-chat-button-fixed.tsx
    echo "Removed global-chat-button-fixed.tsx"
fi

if [ -f "global-chat-button-working.tsx" ]; then
    rm global-chat-button-working.tsx
    echo "Removed global-chat-button-working.tsx"
fi

echo "Cleanup complete. Only global-chat-button.tsx should remain."
