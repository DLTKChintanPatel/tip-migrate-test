#!/usr/bin/env python3
"""
Fix a single file manually with very specific patterns
"""

import os
import re

def fix_app_component():
    """Fix app.component.ts object literal syntax"""
    
    file_path = 'src/sm_client/app/app.component.ts'
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Very specific fix for line 1640: "clockSn": 0; "loginid" -> "clockSn": 0, "loginid"
        content = content.replace('"clockSn": 0; "loginid"', '"clockSn": 0, "loginid"')
        
        # Fix other specific patterns in object literals - only when we have property: value; "property"
        content = re.sub(r'("[^"]*")\s*:\s*([^;,}]+);\s*("[^"]*"\s*:)', r'\1: \2, \3', content)
        
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            
            # Count the fixes
            lines_fixed = 0
            for i, (orig, new) in enumerate(zip(original_content.split('\n'), content.split('\n'))):
                if orig != new:
                    lines_fixed += 1
                    print(f"Line {i+1}: Fixed object property semicolon")
            
            print(f"\nFixed {lines_fixed} object property semicolons in {file_path}")
        else:
            print(f"No fixes needed in {file_path}")
                
    except Exception as e:
        print(f"Error processing {file_path}: {e}")

if __name__ == "__main__":
    fix_app_component()