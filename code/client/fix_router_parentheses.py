#!/usr/bin/env python3
"""
Fix router.navigate calls with misplaced parentheses
"""

import os
import re
import glob

def fix_router_parentheses():
    """Fix malformed router.navigate parentheses"""
    
    files_fixed = 0
    
    # Pattern: router.navigate([...]), { queryParams: ... }
    patterns = [
        # Fix misplaced parentheses in router.navigate
        (r'router\.navigate\(\[([^]]+)\]\), \{ queryParams: ([^}]+) \}', r'router.navigate([\1], { queryParams: \2 })'),
        # Fix extra closing parenthesis
        (r'router\.navigate\(\[([^]]+)\], \{ queryParams: ([^}]+) \}\)', r'router.navigate([\1], { queryParams: \2 })'),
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
                print(f"Fixed router parentheses in {file_path}")
                
        except Exception as e:
            print(f"Error processing {file_path}: {e}")
    
    print(f"\nFixed router parentheses in {files_fixed} files")

if __name__ == "__main__":
    fix_router_parentheses()