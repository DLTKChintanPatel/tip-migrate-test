#!/usr/bin/env python3
"""
PRODUCTION CRITICAL: Complex Module Syntax Fixer
Fixes complex syntax errors in module files
"""
import os
import re
from pathlib import Path

def fix_complex_syntax():
    """Fix complex syntax errors in module files"""
    client_dir = Path(".")
    src_root = client_dir / "src"
    
    if not src_root.exists():
        print("❌ ERROR: src directory not found")
        return
    
    print("🔧 Fixing complex module syntax errors...")
    
    fixed_count = 0
    
    # Find all TypeScript files
    for ts_file in src_root.rglob("*.ts"):
        try:
            content = ts_file.read_text(encoding='utf-8')
            original_content = content
            
            # Fix double commas
            content = re.sub(r',,+', ',', content)
            
            # Fix missing comma before RouterModule when it's immediately followed by other imports
            content = re.sub(
                r'(\s+RouterModule)\s+([A-Z]\w+Module)',
                r'\1,\n    \2',
                content,
                flags=re.MULTILINE
            )
            
            # Fix missing comma in imports array where line starts with capital letter
            content = re.sub(
                r'(\n\s+)(\w+Module\w*)\s*\n(\s+)([A-Z]\w+)',
                r'\1\2,\n\3\4',
                content
            )
            
            # Fix specific pattern: "RouterModuleSomethingElse" should be "RouterModule, SomethingElse"
            content = re.sub(
                r'RouterModule([A-Z]\w+)',
                r'RouterModule,\n    \1',
                content
            )
            
            # Fix missing commas at end of lines in module arrays
            content = re.sub(
                r'(\n\s+\w+Module)\s*\n(\s+[A-Z]\w+)',
                r'\1,\n\2',
                content
            )
            
            # Fix specific comma issues in array declarations
            content = re.sub(
                r'(\s+)(imports|declarations|exports):\s*\[\s*\n(\s+)([^,\]]+)\s*\n(\s+)([^,\]]+)',
                r'\1\2: [\n\3\4,\n\5\6',
                content
            )
            
            if content != original_content:
                ts_file.write_text(content, encoding='utf-8')
                fixed_count += 1
                print(f"  ✅ {ts_file}")
                
        except Exception as e:
            print(f"  ❌ Error fixing {ts_file}: {e}")
    
    print(f"\n✅ COMPLEX SYNTAX FIXES COMPLETE: {fixed_count} files fixed")

if __name__ == "__main__":
    fix_complex_syntax()