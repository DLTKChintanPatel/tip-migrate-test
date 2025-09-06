#!/usr/bin/env python3
"""
Surgical Fix: CSS object literal missing commas
Pattern: 'property': 'value'; -> 'property': 'value',
"""

import os
import re

def surgical_fix_css():
    """Fix CSS object literal syntax errors"""
    
    file_path = 'src/sm_client/app/app.component.ts'
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        lines_fixed = 0
        
        # Fix CSS properties ending with semicolon instead of comma
        # Pattern: 'property' : 'value'; -> 'property' : 'value',
        content = re.sub(
            r"('[^']*')\s*:\s*('[^']*')\s*;(\s*\n\s*[\s}])",
            r"\1: \2,\3",
            content
        )
        
        # Also fix patterns without quotes
        content = re.sub(
            r"(['\"]?[^'\"]*['\"]?)\s*:\s*(['\"][^'\"]*['\"])\s*;(\s*\n\s*[\s}])",
            r"\1: \2,\3",
            content
        )
        
        # Count lines that changed
        if content != original_content:
            original_lines = original_content.split('\n')
            new_lines = content.split('\n')
            for i, (old, new) in enumerate(zip(original_lines, new_lines)):
                if old != new:
                    lines_fixed += 1
                    print(f"Line {i+1}: Fixed CSS syntax")
        
        # Write back the fixed content
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)
        
        print(f"\nFixed CSS object literal syntax: {lines_fixed} lines in {file_path}")
                
    except Exception as e:
        print(f"Error processing {file_path}: {e}")

if __name__ == "__main__":
    surgical_fix_css()