#!/usr/bin/env python3
"""
Fix router.navigate syntax errors - specific patterns
"""

import os
import re
import glob

def fix_router_navigate_errors():
    """Fix specific router.navigate syntax issues"""
    
    files_fixed = 0
    
    for file_path in glob.glob('src/sm_client/app/**/*.ts', recursive=True):
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            
            # Pattern 1: Fix router.navigate with extra closing paren and comma
            # this.router.navigate([route]), { queryParams: {} });
            content = re.sub(
                r'this\.router\.navigate\(\[([^\]]+)\]\),\s*\{\s*queryParams:\s*\{\}\s*\}\);',
                r'this.router.navigate([\1], { queryParams: {} });',
                content
            )
            
            # Pattern 2: Fix router.navigate with extra closing paren and queryParams
            # this.router.navigate([route]), { queryParams: params });
            content = re.sub(
                r'this\.router\.navigate\(\[([^\]]+)\]\),\s*\{\s*queryParams:\s*([^}]+)\s*\}\);',
                r'this.router.navigate([\1], { queryParams: \2 });',
                content
            )
            
            # Pattern 3: Fix router.navigate with just extra params object
            # this.router.navigate([route]), {});
            content = re.sub(
                r'this\.router\.navigate\(\[([^\]]+)\]\),\s*\{\};',
                r'this.router.navigate([\1]);',
                content
            )
            
            if content != original_content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                files_fixed += 1
                print(f"Fixed router.navigate in {file_path}")
                
        except Exception as e:
            print(f"Error processing {file_path}: {e}")
    
    print(f"\nFixed router.navigate syntax in {files_fixed} files")

if __name__ == "__main__":
    fix_router_navigate_errors()