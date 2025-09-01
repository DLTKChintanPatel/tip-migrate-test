#!/usr/bin/env python3
"""
Clean up specific syntax errors introduced by bulk fixes
"""

import os
import re
import glob

def cleanup_syntax_errors():
    """Fix specific problematic patterns"""
    
    files_fixed = 0
    
    for file_path in glob.glob('src/sm_client/app/**/*.ts', recursive=True):
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            
            # Fix 1: Remove extra comma before "path:" in router config
            content = re.sub(
                r',\s*path:\s*\'\'',
                r'path: \'\'',
                content
            )
            
            # Fix 2: Remove extra comma in property declarations
            content = re.sub(
                r'^\s*,\s*(\w+):\s*',
                r'    \1: ',
                content,
                flags=re.MULTILINE
            )
            
            # Fix 3: Remove extra comma in import statements
            content = re.sub(
                r'^\s*,\s*(MIGRATION|//)',
                r'// \1',
                content,
                flags=re.MULTILINE
            )
            
            # Fix 4: Fix double comma patterns
            content = re.sub(r',,+', ',', content)
            
            if content != original_content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                files_fixed += 1
                print(f"Cleaned up syntax in {file_path}")
                
        except Exception as e:
            print(f"Error processing {file_path}: {e}")
    
    print(f"\nCleaned up syntax in {files_fixed} files")

if __name__ == "__main__":
    cleanup_syntax_errors()