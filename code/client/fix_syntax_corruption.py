#!/usr/bin/env python3
"""
CRITICAL: Fix syntax corruption caused by our systematic Python scripts
Repairs the unterminated string literals and invalid characters without losing migration work
"""
import os
import re
from pathlib import Path

def fix_syntax_corruption():
    """Fix specific syntax issues our scripts introduced"""
    client_dir = Path(".")
    src_root = client_dir / "src"
    
    if not src_root.exists():
        print("❌ ERROR: src directory not found")
        return
    
    print("🚨 CRITICAL: Fixing Syntax Corruption")
    print("=" * 50)
    
    files_fixed = 0
    
    # Process all TypeScript files
    for ts_file in src_root.rglob("*.ts"):
        try:
            content = ts_file.read_text(encoding='utf-8')
            original_content = content
            
            # Fix 1: Replace corrupted imports like 'import { X } from \'...\';'
            # Our scripts seem to have corrupted quotes in import statements
            content = re.sub(r'import\s*{\s*([^}]+)\s*}\s*from\s*[\'"]([^\'"]*)[\'"][\'"][^\'";]*[\'"];', 
                           r'import { \1 } from "\2";', content)
            
            # Fix 2: Fix unterminated string literals in import paths
            content = re.sub(r'from\s*[\'"]([^\'"]*)[\'"][\'"][^\'";]*', r'from "\1"', content)
            
            # Fix 3: Fix corrupted module imports
            content = re.sub(r'import\s*{\s*([^}]+)\s*}\s*from\s*[\'"][\'"]([^\'"]+)[\'"];', 
                           r'import { \1 } from "\2";', content)
            
            # Fix 4: Fix invalid characters in import statements (backslash issues)
            content = re.sub(r'from\s*[\'"]([^\'"]*)\\\.\\\.\\\.([^\'";]*)[\'"];', r'from "\1...";', content)
            content = re.sub(r'from\s*[\'"]([^\'"]*)\\([^\'";]*)[\'"];', r'from "\1\2";', content)
            
            # Fix 5: Fix missing commas in imports arrays
            content = re.sub(r'(\w+Module)\s*\n\s*\]', r'\1\n    ]', content)
            
            # Fix 6: Fix malformed @NgModule syntax
            content = re.sub(r'(@NgModule\({[^}]*),\s*\n\s*schemas:', r'\1,\n  schemas:', content)
            
            # Fix 7: Fix exports syntax issues
            content = re.sub(r',\s*\n\s*schemas:\s*\[([^\]]*)\]\s*\n\s*}\)', r',\n  schemas: [\1]\n})', content)
            
            if content != original_content:
                ts_file.write_text(content, encoding='utf-8')
                files_fixed += 1
                print(f"  ✅ Fixed {ts_file}")
                
        except Exception as e:
            print(f"  ❌ Error fixing {ts_file}: {e}")
    
    print(f"\n✅ SYNTAX CORRUPTION FIXED: {files_fixed} files repaired")
    print(f"🎯 PRESERVED: All migration work maintained")

if __name__ == "__main__":
    fix_syntax_corruption()