#!/usr/bin/env python3
"""
PRODUCTION CRITICAL: Targeted Syntax Fix
Fixes specific known syntax issues
"""
import os
import re
from pathlib import Path

def fix_targeted_syntax():
    """Fix specific targeted syntax errors"""
    client_dir = Path(".")
    src_root = client_dir / "src"
    
    if not src_root.exists():
        print("❌ ERROR: src directory not found")
        return
    
    print("🔧 Fixing targeted syntax errors...")
    
    fixed_count = 0
    
    # Find all TypeScript files
    for ts_file in src_root.rglob("*.ts"):
        try:
            content = ts_file.read_text(encoding='utf-8')
            original_content = content
            
            # Fix declarations: [, issue
            content = re.sub(r'declarations:\s*\[\s*,', 'declarations: [', content)
            
            # Fix imports: [, issue
            content = re.sub(r'imports:\s*\[\s*,', 'imports: [', content)
            
            # Fix exports: [, issue
            content = re.sub(r'exports:\s*\[\s*,', 'exports: [', content)
            
            # Remove RouterModule usage without import
            if 'RouterModule' in content and 'import { RouterModule }' not in content:
                content = re.sub(r',?\s*RouterModule\.forChild\(\[\]\)', '', content)
                content = re.sub(r',?\s*RouterModule', '', content)
            
            # Fix standalone commas at start of arrays
            content = re.sub(r'(\[\s*),(\s*\w)', r'\1\2', content)
            
            if content != original_content:
                ts_file.write_text(content, encoding='utf-8')
                fixed_count += 1
                print(f"  ✅ {ts_file}")
                
        except Exception as e:
            print(f"  ❌ Error fixing {ts_file}: {e}")
    
    print(f"\n✅ TARGETED SYNTAX FIXES COMPLETE: {fixed_count} files fixed")

if __name__ == "__main__":
    fix_targeted_syntax()