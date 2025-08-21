#!/usr/bin/env python3
"""
PRODUCTION CRITICAL: Module Syntax Fixer
Fixes missing commas in module declarations
"""
import os
import re
from pathlib import Path

def fix_module_syntax():
    """Fix missing commas in module import/export arrays"""
    client_dir = Path(".")
    src_root = client_dir / "src"
    
    if not src_root.exists():
        print("❌ ERROR: src directory not found")
        return
    
    print("🔧 Fixing module syntax errors...")
    
    fixed_count = 0
    
    # Find all TypeScript files
    for ts_file in src_root.rglob("*.ts"):
        try:
            content = ts_file.read_text(encoding='utf-8')
            original_content = content
            
            # Fix missing commas in imports array
            content = re.sub(
                r'(\s+imports:\s*\[\s*[^\]]*?)(\n\s+)(\w+)',
                r'\1,\2\3',
                content,
                flags=re.MULTILINE
            )
            
            # Fix missing commas in declarations array
            content = re.sub(
                r'(\s+declarations:\s*\[\s*[^\]]*?)(\n\s+)(\w+)',
                r'\1,\2\3',
                content,
                flags=re.MULTILINE
            )
            
            # Fix missing commas in exports array
            content = re.sub(
                r'(\s+exports:\s*\[\s*[^\]]*?)(\n\s+)(\w+)',
                r'\1,\2\3',
                content,
                flags=re.MULTILINE
            )
            
            # Fix specific pattern: ]\nexports
            content = re.sub(
                r'(\s*\])\s*\nexports',
                r'\1,\nexports',
                content,
                flags=re.MULTILINE
            )
            
            if content != original_content:
                ts_file.write_text(content, encoding='utf-8')
                fixed_count += 1
                print(f"  ✅ {ts_file}")
                
        except Exception as e:
            print(f"  ❌ Error fixing {ts_file}: {e}")
    
    print(f"\n✅ SYNTAX FIXES COMPLETE: {fixed_count} files fixed")

if __name__ == "__main__":
    fix_module_syntax()