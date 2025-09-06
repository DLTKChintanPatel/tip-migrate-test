#!/usr/bin/env python3
"""
Emergency recovery from corrupted bulk regex fixes
"""

import os
import re
import glob

def emergency_recovery():
    """Fix critical syntax corruption patterns"""
    
    files_fixed = 0
    
    for file_path in glob.glob('src/sm_client/app/**/*.ts', recursive=True):
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            
            # Fix 1: standalone: true; -> standalone: true,
            content = re.sub(r'standalone:\s*true;', 'standalone: true,', content)
            
            # Fix 2: true !: false; -> true : false,
            content = re.sub(r'true\s*!\s*:\s*false;', 'true : false,', content)
            
            # Fix 3: Fix corrupted ternary operators
            content = re.sub(r'(\w+)\s*!\s*:\s*(\w+);', r'\1 : \2,', content)
            
            # Fix 4: Fix case statement semicolons -> nothing
            content = re.sub(r'case\s+"([^"]+)":\s*;', r'case "\1":', content)
            
            # Fix 5: Fix switch break semicolons -> nothing  
            content = re.sub(r'break;\s*;', 'break;', content)
            
            # Fix 6: Fix missing closing brackets in router.navigate
            content = re.sub(
                r'this\.router\.navigate\(\[([^\]]+)\]\);',
                r'this.router.navigate([\1]);',
                content
            )
            
            # Fix 7: Fix missing closing brackets with queryParams
            content = re.sub(
                r'this\.router\.navigate\(\[([^\]]+)\],\s*\{\s*queryParams:\s*([^}]*)\s*\}\);',
                r'this.router.navigate([\1], { queryParams: \2 });',
                content
            )
            
            if content != original_content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                files_fixed += 1
                print(f"Emergency recovery applied to {file_path}")
                
        except Exception as e:
            print(f"Error processing {file_path}: {e}")
    
    print(f"\nEmergency recovery applied to {files_fixed} files")

if __name__ == "__main__":
    emergency_recovery()