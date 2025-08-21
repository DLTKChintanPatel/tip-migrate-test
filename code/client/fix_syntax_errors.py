#!/usr/bin/env python3
"""
URGENT FIX: Remove double commas introduced by previous script
"""

import os
import re
import glob

def fix_double_commas(file_path):
    """Remove double commas that were accidentally introduced"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Fix double commas
        content = content.replace(',,', ',')
        
        # Only write if changed
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return True
        return False
        
    except Exception as e:
        print(f"Error processing {file_path}: {e}")
        return False

def main():
    """Fix all TypeScript files with double commas"""
    
    # Find all .ts files
    ts_files = glob.glob("src/**/*.ts", recursive=True)
    
    print(f"Fixing double commas in {len(ts_files)} TypeScript files")
    
    fixed_count = 0
    
    for file_path in ts_files:
        if fix_double_commas(file_path):
            fixed_count += 1
            print(f"Fixed: {file_path}")
    
    print(f"\n✅ FIXED: {fixed_count} files had double comma syntax errors removed")

if __name__ == "__main__":
    main()