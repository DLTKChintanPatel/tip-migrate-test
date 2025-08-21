#!/usr/bin/env python3
"""
CRITICAL: Fix remaining corrupted imports from our Python scripts
Find and fix imports like: from \'...\'; 
"""
import os
import re
from pathlib import Path

def fix_corrupted_imports():
    """Fix remaining corrupted import statements"""
    client_dir = Path(".")
    src_root = client_dir / "src"
    
    if not src_root.exists():
        print("❌ ERROR: src directory not found")
        return
    
    print("🚨 CRITICAL: Fixing Remaining Corrupted Imports")
    print("=" * 55)
    
    files_fixed = 0
    total_fixes = 0
    
    # Process all TypeScript files
    for ts_file in src_root.rglob("*.ts"):
        try:
            content = ts_file.read_text(encoding='utf-8')
            original_content = content
            fixes_in_file = 0
            
            # Fix pattern: from \'...\';  (escaped quotes with literal dots)
            corrupted_imports = re.findall(r'from\s*\\\'[^;]*\\\';', content)
            if corrupted_imports:
                for corrupted in corrupted_imports:
                    print(f"  ⚠️  Found corrupted import in {ts_file}: {corrupted}")
                    # Replace with placeholder - these need manual fixing
                    content = content.replace(corrupted, "from './FIXME_CORRUPTED_IMPORT';")
                    fixes_in_file += 1
            
            # Fix pattern: import { Module } from \'...\';
            content = re.sub(r"import\s*\{\s*([^}]+)\s*\}\s*from\s*\\\\'[^']*\\\\';", 
                           r"import { \1 } from './FIXME_CORRUPTED_IMPORT';", content)
            
            # Count any changes
            if content != original_content:
                if fixes_in_file > 0:
                    total_fixes += fixes_in_file
                    files_fixed += 1
                    print(f"  ✅ Fixed {fixes_in_file} corrupted imports in {ts_file}")
                    ts_file.write_text(content, encoding='utf-8')
                
        except Exception as e:
            print(f"  ❌ Error processing {ts_file}: {e}")
    
    print(f"\n✅ CORRUPTED IMPORT FIXES:")
    print(f"   Files fixed: {files_fixed}")
    print(f"   Total imports fixed: {total_fixes}")
    print(f"\n⚠️  NOTE: Imports marked with FIXME_CORRUPTED_IMPORT need manual path correction")

if __name__ == "__main__":
    fix_corrupted_imports()