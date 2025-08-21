#!/usr/bin/env python3
"""
PRODUCTION CRITICAL: Module Export Fixer
Fixes missing module exports and import formatting issues
"""
import os
import re
from pathlib import Path

def fix_module_exports():
    """Fix missing module exports and import formatting"""
    client_dir = Path(".")
    src_root = client_dir / "src"
    
    if not src_root.exists():
        print("❌ ERROR: src directory not found")
        return
    
    print("🔧 Fixing module exports and import formatting...")
    
    fixed_count = 0
    
    # Process all module TypeScript files
    for ts_file in src_root.rglob("*.module.ts"):
        try:
            content = ts_file.read_text(encoding='utf-8')
            original_content = content
            
            # Fix missing newlines in import statements
            # Pattern: "import { A }import { B }" -> "import { A }\nimport { B }"
            content = re.sub(
                r'(import.*?from.*?[\'"];?)import\s*{',
                r'\1\nimport {',
                content
            )
            
            # Fix missing newlines after comments before imports
            content = re.sub(
                r'(// [^\n]*?)import\s*{',
                r'\1\nimport {',
                content
            )
            
            # Find module class names (like "class DashboardModule")
            module_matches = re.findall(r'class\s+(\w+Module)\s*\{', content)
            
            if module_matches:
                for module_name in module_matches:
                    # Check if export already exists
                    if not re.search(rf'export.*{module_name}', content):
                        # Add export statement at the end
                        content = content.rstrip() + f'\n\nexport {{ {module_name} }};'
            
            # Fix common spacing issues
            content = re.sub(r'}\s*from\s*[\'"][^\'"]*[\'"];?\s*@NgModule', r'} from \'...\';\n\n@NgModule', content)
            
            if content != original_content:
                ts_file.write_text(content, encoding='utf-8')
                fixed_count += 1
                print(f"  ✅ {ts_file}")
                
        except Exception as e:
            print(f"  ❌ Error fixing {ts_file}: {e}")
    
    print(f"\n✅ MODULE EXPORT FIXES COMPLETE: {fixed_count} files fixed")

if __name__ == "__main__":
    fix_module_exports()