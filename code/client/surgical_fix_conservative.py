#!/usr/bin/env python3
"""
Conservative surgical fix - only handle very specific, safe patterns
"""

import os
import re

def fix_css_semicolons_only():
    """Fix only CSS object literal semicolons to commas - very safe pattern"""
    
    files_to_fix = [
        'src/sm_client/app/app.component.ts'
    ]
    
    total_fixes = 0
    
    for file_path in files_to_fix:
        if not os.path.exists(file_path):
            continue
            
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            
            # Very specific pattern: CSS property with semicolon before closing brace or next property
            # Only fix lines that end with '; followed by newline and whitespace
            content = re.sub(
                r"('[^']*')\s*:\s*('[^']*')\s*;\s*(\n\s*['}])",
                r"\1: \2,\3",
                content
            )
            
            if content != original_content:
                lines_changed = len([line for line in content.split('\n')]) - len([line for line in original_content.split('\n')])
                
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                
                fixes_count = original_content.count("';") - content.count("';")
                total_fixes += fixes_count
                print(f"✅ Fixed {fixes_count} CSS semicolons in {file_path}")
                
        except Exception as e:
            print(f"❌ Error with {file_path}: {e}")
    
    print(f"\nTotal CSS semicolon fixes: {total_fixes}")

if __name__ == "__main__":
    fix_css_semicolons_only()