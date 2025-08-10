#!/bin/bash

# ARPO Studio - Safe Duplicate File Cleanup Script
# Run this script to remove backup/duplicate files safely

echo "🧹 ARPO Studio Cleanup Script"
echo "================================"
echo "This script will remove duplicate and backup files safely."
echo ""

# Create backup directory first
echo "📁 Creating backup directory..."
mkdir -p ./cleanup-backup
mkdir -p ./cleanup-backup/app
mkdir -p ./cleanup-backup/components

# Function to safely remove file after backing it up
safe_remove() {
    local file=$1
    if [ -f "$file" ]; then
        echo "🔄 Backing up and removing: $file"
        cp "$file" "./cleanup-backup/$file"
        rm "$file"
        echo "✅ Removed: $file"
    else
        echo "⚠️  File not found: $file"
    fi
}

echo ""
echo "🗑️  Removing duplicate page files..."
safe_remove "app/page_broken.tsx"
safe_remove "app/page_fixed.tsx"

echo ""
echo "🗑️  Removing duplicate component files..."
safe_remove "components/auction-calendar-fixed.tsx"
safe_remove "components/auction-chat-backup.tsx"
safe_remove "components/auction-chat-with-banner.tsx"
safe_remove "components/auction-chat-with-banner-fixed.tsx"
safe_remove "components/global-chat-button.tsx"

echo ""
echo "🗑️  Removing duplicate terms page files..."
safe_remove "components/terms-page-old.tsx"
safe_remove "components/terms-page-new.tsx"
safe_remove "components/terms-hey-look.tsx"
safe_remove "components/terms-professional.tsx"

echo ""
echo "📊 Cleanup Summary:"
echo "=================="

# Count files in backup
backup_count=$(find ./cleanup-backup -name "*.tsx" | wc -l | tr -d ' ')
echo "📁 Files backed up: $backup_count"

# Calculate space saved
if [ -d "./cleanup-backup" ]; then
    space_saved=$(du -sh ./cleanup-backup | cut -f1)
    echo "💾 Space reclaimed: ~$space_saved"
fi

echo ""
echo "✅ Cleanup completed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Run 'npm run build' to verify everything still works"
echo "2. Test the application functionality"
echo "3. If everything works, you can delete ./cleanup-backup directory"
echo "4. Review CODEBASE_AUDIT_REPORT.md for remaining fixes"
echo ""
echo "🔄 To restore files if needed:"
echo "   cp -r ./cleanup-backup/* ./"
echo ""

# Optional: Run build test
read -p "🧪 Run build test now? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🔨 Running build test..."
    npm run build
    echo "✅ Build test completed!"
fi

echo "🎉 All done!"
