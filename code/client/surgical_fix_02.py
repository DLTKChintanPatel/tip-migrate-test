#!/usr/bin/env python3
"""
Surgical Fix 02: Component decorator syntax
Pattern: standalone: true; -> standalone: true,
"""

import os
import re
import glob

def surgical_fix_02():
    """Fix Component decorator syntax errors"""
    
    files_fixed = 0
    
    for file_path in glob.glob('src/sm_client/app/**/*.ts', recursive=True):
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            
            # Fix 1: standalone: true; -> standalone: true,
            content = re.sub(r'standalone:\s*true;', 'standalone: true,', content)
            
            # Fix 2: templateUrl: '...' without comma
            content = re.sub(
                r"(templateUrl:\s*['\"][^'\"]*['\"])\s*\n\s*(standalone:|imports:|selector:)",
                r"\1,\n    \2",
                content
            )
            
            # Fix 3: selector: '...' without comma  
            content = re.sub(
                r"(selector:\s*['\"][^'\"]*['\"])\s*\n\s*(templateUrl:|standalone:|imports:)",
                r"\1,\n    \2",
                content
            )
            
            if content != original_content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                files_fixed += 1
                print(f"Fixed Component decorator syntax in {file_path}")
                
        except Exception as e:
            print(f"Error processing {file_path}: {e}")
    
    print(f"\nFixed Component decorator syntax in {files_fixed} files")

if __name__ == "__main__":
    surgical_fix_02()