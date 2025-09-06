#!/usr/bin/env python3
"""
Fix Component decorator semicolons to commas
Pattern: selector: 'name'; -> selector: 'name',
"""

import os
import re
import glob

def fix_component_decorator_syntax():
    """Fix Component decorator semicolons"""
    
    total_fixes = 0
    files_fixed = 0
    
    for file_path in glob.glob('src/sm_client/app/**/*.ts', recursive=True):
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            file_fixes = 0
            
            # Fix selector semicolons
            selector_fixes = len(re.findall(r'selector\s*:\s*[\'"][^\'"]*[\'"]', content))
            content = re.sub(r'(selector\s*:\s*[\'"][^\'"]*[\'"])\s*;', r'\1,', content)
            
            # Fix templateUrl semicolons
            template_fixes = len(re.findall(r'templateUrl\s*:\s*[\'"][^\'"]*[\'"]', content))
            content = re.sub(r'(templateUrl\s*:\s*[\'"][^\'"]*[\'"])\s*;', r'\1,', content)
            
            # Fix standalone semicolons
            standalone_fixes = len(re.findall(r'standalone\s*:\s*true', content))
            content = re.sub(r'(standalone\s*:\s*true)\s*;', r'\1,', content)
            
            # Fix styleUrls semicolons
            style_fixes = len(re.findall(r'styleUrls\s*:\s*\[[^\]]*\]', content))
            content = re.sub(r'(styleUrls\s*:\s*\[[^\]]*\])\s*;', r'\1,', content)
            
            file_fixes = selector_fixes + template_fixes + standalone_fixes + style_fixes
            
            if content != original_content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                
                if file_fixes > 0:
                    total_fixes += file_fixes
                    files_fixed += 1
                    print(f"✅ Fixed {file_fixes} Component decorator semicolons in {file_path}")
                
        except Exception as e:
            print(f"❌ Error processing {file_path}: {e}")
    
    print(f"\nTotal: Fixed {total_fixes} Component decorator semicolons in {files_fixed} files")

if __name__ == "__main__":
    fix_component_decorator_syntax()