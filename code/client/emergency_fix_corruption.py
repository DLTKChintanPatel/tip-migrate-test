#!/usr/bin/env python3
"""
Emergency fix for corrupted loadComponent syntax
"""

import os
import re
import glob

def emergency_fix():
    """Fix the corrupted m., ) patterns immediately"""
    
    files_fixed = 0
    
    for file_path in glob.glob('src/sm_client/app/**/*.ts', recursive=True):
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            
            # Fix the corrupted loadComponent pattern: m., ) -> m.Component)
            content = re.sub(r'm\.,\s*\)', 'm.Component)', content)
            
            # Fix corrupted router.navigate patterns
            content = re.sub(
                r'this\.router\.navigate\(\[([^\]]+)\]\),\s*\{\s*queryParams:\s*\{\},\s*\{[^}]+\}\s*\}\);',
                r'this.router.navigate([\1], { queryParams: {} });',
                content
            )
            
            # Fix corrupted router.navigate with extra objects
            content = re.sub(
                r'this\.router\.navigate\(\[([^\]]+)\]\),\s*\{\},\s*\{[^}]+\}\);',
                r'this.router.navigate([\1]);',
                content
            )
            
            if content != original_content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                files_fixed += 1
                print(f"Emergency fix applied to {file_path}")
                
        except Exception as e:
            print(f"Error processing {file_path}: {e}")
    
    print(f"\nEmergency fixes applied to {files_fixed} files")

if __name__ == "__main__":
    emergency_fix()