#!/usr/bin/env python3
"""
Surgical Fix 01: Assignment comma followed by declaration
Pattern: var = val, let -> var = val; let
"""

import os
import re
import glob

def surgical_fix_01():
    """Fix assignment comma followed by declaration"""
    
    files_fixed = 0
    
    for file_path in glob.glob('src/sm_client/app/**/*.ts', recursive=True):
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            
            # Fix: assignment followed by comma then variable declaration
            # Pattern: something = value, let/var/const variable
            content = re.sub(
                r'(\w+\s*=\s*[^,\n]+),\s+(let|var|const)\s+',
                r'\1;\n                \2 ',
                content
            )
            
            # Fix: property assignment with comma then let
            # Pattern: this.property = value, let variable
            content = re.sub(
                r'(this\.\w+\s*=\s*[^,\n]+),\s+(let|var|const)\s+',
                r'\1;\n                \2 ',
                content
            )
            
            if content != original_content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                files_fixed += 1
                print(f"Fixed assignment-declaration syntax in {file_path}")
                
        except Exception as e:
            print(f"Error processing {file_path}: {e}")
    
    print(f"\nFixed assignment-declaration syntax in {files_fixed} files")

if __name__ == "__main__":
    surgical_fix_01()