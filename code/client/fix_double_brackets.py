#!/usr/bin/env python3
"""
Fix router.navigate calls with double object bracket syntax
"""

import os
import re
import glob

def fix_double_brackets():
    """Fix router.navigate double object bracket patterns"""
    
    files_fixed = 0
    
    # Specific patterns I see in the code
    patterns = [
        # Pattern: { queryParams: params, { "inherit": false }) }
        (r'router\.navigate\(\[([^]]+)\], \{ queryParams: ([^,]+), \{ "inherit": false \}\) \}\)', r'router.navigate([\1], { queryParams: \2, skipLocationChange: false })'),
        # Pattern: { queryParams: params, { "reload": state }) }  
        (r'router\.navigate\(\[([^]]+)\], \{ queryParams: ([^,]+), \{ "reload": ([^}]+) \}\) \}\)', r'router.navigate([\1], { queryParams: \2, skipLocationChange: false })'),
        # Pattern: { queryParams: params, { "inherit": false } })
        (r'router\.navigate\(\[([^]]+)\], \{ queryParams: ([^,]+), \{ "inherit": false \} \}\)', r'router.navigate([\1], { queryParams: \2, skipLocationChange: false })'),
    ]
    
    for file_path in glob.glob('src/sm_client/app/**/*.ts', recursive=True):
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            
            for pattern, replacement in patterns:
                content = re.sub(pattern, replacement, content, flags=re.MULTILINE)
            
            if content != original_content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                files_fixed += 1
                print(f"Fixed double brackets in {file_path}")
                
        except Exception as e:
            print(f"Error processing {file_path}: {e}")
    
    print(f"\nFixed double brackets in {files_fixed} files")

if __name__ == "__main__":
    fix_double_brackets()