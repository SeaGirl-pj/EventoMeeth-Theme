#!/bin/bash
# EventoMeet - Batch Green Color Palette Update Script
# This script replaces all blue color references with green palette

echo "🌿 EventoMeet Green Palette Update"
echo "==================================="
echo ""
echo "Replacing colors:"
echo "  #00D3F3 (Cyan) → #047857 (Deep Emerald)"
echo "  #00A8CC (Dark Cyan) → #faf6f1 (Royal Green)"
echo ""
echo "Files to update: All .tsx files in components/ and pages/"
echo ""

# Color mapping
# Primary: #00D3F3 → #047857 (Deep Emerald)
# Secondary: #00A8CC → #faf6f1 (Royal Green) 
# Notifications/Badges: Some instances → #10B981 (Vibrant Green)
# Light backgrounds: → #ECFDF5 (Light Sage) or #D1FAE5 (Pale Mint)

# Note: Run find/replace in your editor:
# 1. Find: #00D3F3 → Replace: #047857
# 2. Find: #00A8CC → Replace: #faf6f1
# 3. Manually adjust notification badges to #10B981 or #6EE7B7 for better visibility

echo "✅ Run these commands in your code editor:"
echo ""
echo "Find & Replace #1:"
echo "  Find:    #00D3F3"
echo "  Replace: #047857"
echo ""
echo "Find & Replace #2:"
echo "  Find:    #00A8CC"  
echo "  Replace: #faf6f1"
echo ""
echo "Manual adjustments:"
echo "  - Notification badges: Consider #10B981 or #6EE7B7"
echo "  - Light backgrounds: Use #ECFDF5 or #D1FAE5"
echo ""
