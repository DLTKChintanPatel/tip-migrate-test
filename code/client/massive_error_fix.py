#!/usr/bin/env python3
"""
Massive TypeScript error fix - fix all remaining syntax patterns
"""

import os
import re
import glob

def fix_massive_errors():
    """Fix all remaining TypeScript syntax errors"""
    
    files_fixed = 0
    
    for file_path in glob.glob('src/sm_client/app/**/*.ts', recursive=True):
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            
            # Fix 1: router.navigate with extra closing bracket and comma
            content = re.sub(
                r'this\.router\.navigate\(\[([^\]]+)\]\),\s*\{\s*queryParams:\s*([^}]*)\s*\}\);',
                r'this.router.navigate([\1], { queryParams: \2 });',
                content
            )
            
            # Fix 2: router.navigate with nested object syntax {reload:url}
            content = re.sub(
                r'\{\s*queryParams:\s*([^,}]+),\s*\{([^}]+)\}\s*\}',
                r'{ queryParams: \1, skipLocationChange: false }',
                content
            )
            
            # Fix 3: Missing semicolons in router.navigate calls
            content = re.sub(
                r'this\.router\.navigate\(([^)]+)\)([^;])\s*$',
                r'this.router.navigate(\1);\2',
                content,
                flags=re.MULTILINE
            )
            
            # Fix 4: Fix malformed object syntax in router.navigate
            content = re.sub(
                r'\{\s*reload:\s*([^}]+)\s*\}',
                r'{ skipLocationChange: false }',
                content
            )
            
            # Fix 5: Fix missing commas in object literals
            content = re.sub(
                r'(\w+):\s*([^,}]+)\s+(\w+):',
                r'\1: \2, \3:',
                content
            )
            
            if content != original_content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                files_fixed += 1
                print(f"Fixed syntax errors in {file_path}")
                
        except Exception as e:
            print(f"Error processing {file_path}: {e}")
    
    print(f"\nFixed syntax errors in {files_fixed} files")

if __name__ == "__main__":
    fix_massive_errors()