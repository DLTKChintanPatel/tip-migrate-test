#!/usr/bin/env python3
"""
PRODUCTION CRITICAL: Import Placement Fixer
Fixes NavigationService imports that were placed inside other import blocks
"""
import os
import re
from pathlib import Path

def fix_import_placement():
    """Fix NavigationService import placement issues"""
    client_dir = Path(".")
    src_root = client_dir / "src"
    
    if not src_root.exists():
        print("❌ ERROR: src directory not found")
        return
    
    print("🔧 Fixing import placement issues...")
    
    fixed_count = 0
    
    # Process all TypeScript files
    for ts_file in src_root.rglob("*.ts"):
        try:
            content = ts_file.read_text(encoding='utf-8')
            original_content = content
            
            # Fix NavigationService imports that are placed inside other import blocks
            # Pattern: import {\nimport { NavigationService }...
            pattern = r'import\s*\{\s*\nimport\s*\{\s*NavigationService.*?\}\s*from.*?navigation\.service.*?;\s*\n'
            if re.search(pattern, content, re.DOTALL):
                # Extract the NavigationService import
                nav_import_match = re.search(r'import\s*\{\s*NavigationService.*?\}\s*from.*?navigation\.service.*?;', content)
                if nav_import_match:
                    nav_import = nav_import_match.group(0)
                    # Remove it from the wrong place
                    content = re.sub(pattern, 'import {\n', content, flags=re.DOTALL)
                    # Add it at the proper location (after other imports)
                    last_import_pos = content.rfind("import")
                    if last_import_pos != -1:
                        import_line_end = content.find('\n', last_import_pos)
                        if import_line_end != -1:
                            content = content[:import_line_end + 1] + nav_import + '\n' + content[import_line_end + 1:]
            
            if content != original_content:
                ts_file.write_text(content, encoding='utf-8')
                fixed_count += 1
                print(f"  ✅ {ts_file}")
                
        except Exception as e:
            print(f"  ❌ Error fixing {ts_file}: {e}")
    
    print(f"\n✅ IMPORT PLACEMENT FIXES COMPLETE: {fixed_count} files fixed")

if __name__ == "__main__":
    fix_import_placement()