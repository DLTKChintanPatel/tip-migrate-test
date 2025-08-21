#!/usr/bin/env python3
"""
PRODUCTION CRITICAL: Malformed Import Fixer
Fixes malformed import statements with incorrect quotes and formatting
"""
import os
import re
from pathlib import Path

def fix_malformed_imports():
    """Fix malformed import statements"""
    client_dir = Path(".")
    src_root = client_dir / "src"
    
    if not src_root.exists():
        print("❌ ERROR: src directory not found")
        return
    
    print("🔧 Fixing malformed import statements...")
    
    fixed_count = 0
    
    # Process all TypeScript files
    for ts_file in src_root.rglob("*.ts"):
        try:
            content = ts_file.read_text(encoding='utf-8')
            original_content = content
            
            # Fix malformed imports with \' instead of '
            content = re.sub(r"from\\\'([^']*?)\\\'", r"from '\1'", content)
            content = re.sub(r"import.*?from\\\'([^']*?)\\\'", r"import ... from '\1'", content)
            
            # Fix imports ending with \';
            content = re.sub(r"from\\\'([^']*?)\\\';", r"from '\1';", content)
            
            # Fix patterns like "from \'...\';" 
            content = re.sub(r"from\\\'\.\.\.\\\'", r"from '...'", content)
            
            # Fix malformed state imports: "from ...;" should be commented/removed
            content = re.sub(r"import.*?from\s+\.\.\.\s*;", "// MIGRATION: State import disabled", content)
            
            # Fix component imports ending with \'
            content = re.sub(r"from\\\'([^']*?)\\\';", r"from '\1';", content)
            
            if content != original_content:
                ts_file.write_text(content, encoding='utf-8')
                fixed_count += 1
                print(f"  ✅ {ts_file}")
                
        except Exception as e:
            print(f"  ❌ Error fixing {ts_file}: {e}")
    
    print(f"\n✅ MALFORMED IMPORT FIXES COMPLETE: {fixed_count} files fixed")

if __name__ == "__main__":
    fix_malformed_imports()