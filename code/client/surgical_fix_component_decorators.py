#!/usr/bin/env python3
"""
Very targeted fix for Component decorator syntax ONLY
Fix semicolons to commas in @Component decorators
"""

import os
import re
import glob

def fix_component_decorators():
    """Fix Component decorator syntax errors only"""
    
    total_fixes = 0
    files_processed = 0
    
    # Process all TypeScript files  
    for file_path in glob.glob('src/sm_client/app/**/*.ts', recursive=True):
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            
            # Very specific pattern: Inside @Component decorator, fix semicolons to commas
            # Only between @Component({ and })
            def fix_decorator_content(match):
                decorator_content = match.group(1)
                # Fix specific properties with semicolons
                decorator_content = re.sub(r'(selector\s*:\s*[\'"][^\'"]*[\'"])\s*;', r'\1,', decorator_content)
                decorator_content = re.sub(r'(templateUrl\s*:\s*[\'"][^\'"]*[\'"])\s*;', r'\1,', decorator_content)
                decorator_content = re.sub(r'(standalone\s*:\s*true)\s*;', r'\1,', decorator_content)
                decorator_content = re.sub(r'(styleUrls\s*:\s*\[[^\]]*\])\s*;', r'\1,', decorator_content)
                return f"@Component({decorator_content})"
            
            # Match @Component({ ... }) blocks
            content = re.sub(r'@Component\((\{[^}]*\})\)', fix_decorator_content, content, flags=re.DOTALL)
            
            if content != original_content:
                fixes_in_file = original_content.count('selector:') - content.count('selector:') + \
                               original_content.count('templateUrl:') - content.count('templateUrl:') + \
                               original_content.count('standalone: true;') - content.count('standalone: true;')
                
                # Actually count semicolon fixes more precisely
                original_lines = original_content.split('\n')
                new_lines = content.split('\n')
                fixes_in_file = 0
                for orig, new in zip(original_lines, new_lines):
                    if orig != new and ('selector:' in orig or 'templateUrl:' in orig or 'standalone:' in orig):
                        fixes_in_file += 1
                
                if fixes_in_file > 0:
                    total_fixes += fixes_in_file
                    files_processed += 1
                    
                    with open(file_path, 'w', encoding='utf-8') as f:
                        f.write(content)
                    
                    print(f"✅ Fixed {fixes_in_file} Component decorator semicolons in {file_path}")
                
        except Exception as e:
            print(f"❌ Error processing {file_path}: {e}")
    
    print(f"\nTotal: Fixed {total_fixes} Component decorator semicolons in {files_processed} files")

if __name__ == "__main__":
    fix_component_decorators()