#!/usr/bin/env python3
"""
PRODUCTION CRITICAL: Routing Module Fixer
Fixes syntax errors in Angular routing modules
"""
import os
import re
from pathlib import Path

def fix_routing_modules():
    """Fix syntax errors in routing modules"""
    client_dir = Path(".")
    src_root = client_dir / "src"
    
    if not src_root.exists():
        print("❌ ERROR: src directory not found")
        return
    
    print("🔧 Fixing routing module syntax errors...")
    
    fixed_count = 0
    
    # Process all TypeScript files
    for ts_file in src_root.rglob("*.ts"):
        try:
            content = ts_file.read_text(encoding='utf-8')
            original_content = content
            
            # Fix malformed imports: "import {, Routes }" -> "import { RouterModule, Routes }"
            content = re.sub(
                r'import\s*\{\s*,\s*Routes\s*\}',
                'import { RouterModule, Routes }',
                content
            )
            
            # Fix missing RouterModule in imports: "imports: [.forChild(routes)]" -> "imports: [RouterModule.forChild(routes)]"
            content = re.sub(
                r'imports:\s*\[\s*\.forChild\(',
                'imports: [RouterModule.forChild(',
                content
            )
            
            # Fix missing RouterModule in imports: "imports: [.forRoot(" -> "imports: [RouterModule.forRoot("
            content = re.sub(
                r'imports:\s*\[\s*\.forRoot\(',
                'imports: [RouterModule.forRoot(',
                content
            )
            
            # Add RouterModule import if it's being used but not imported
            if 'RouterModule' in content and 'import' in content:
                if not re.search(r"import.*RouterModule.*from.*@angular/router", content):
                    # Add RouterModule to existing Angular router import
                    if re.search(r"import\s*{[^}]*Routes[^}]*}\s*from\s*['\"]@angular/router['\"]", content):
                        content = re.sub(
                            r"import\s*{\s*Routes\s*}\s*from\s*['\"]@angular/router['\"]",
                            "import { RouterModule, Routes } from '@angular/router'",
                            content
                        )
                    else:
                        # Add new import
                        import_match = re.search(r'(import.*?from.*?[\'"];)\n', content, re.MULTILINE)
                        if import_match:
                            last_import_pos = content.rfind("import")
                            if last_import_pos != -1:
                                import_line_end = content.find('\n', last_import_pos)
                                if import_line_end != -1:
                                    router_import = "import { RouterModule, Routes } from '@angular/router';\n"
                                    content = content[:import_line_end + 1] + router_import + content[import_line_end + 1:]
            
            if content != original_content:
                ts_file.write_text(content, encoding='utf-8')
                fixed_count += 1
                print(f"  ✅ {ts_file}")
                
        except Exception as e:
            print(f"  ❌ Error fixing {ts_file}: {e}")
    
    print(f"\n✅ ROUTING MODULE FIXES COMPLETE: {fixed_count} files fixed")

if __name__ == "__main__":
    fix_routing_modules()