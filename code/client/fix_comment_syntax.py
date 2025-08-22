#!/usr/bin/env python3
"""
FIX COMMENT SYNTAX ISSUES
Fix single slash comments (/) to proper double slash comments (//)
"""

import os
import re
import glob

def fix_comment_syntax():
    """Fix single slash comments to double slash comments"""
    print("🔧 FIXING COMMENT SYNTAX ISSUES")
    
    component_files = glob.glob("src/sm_client/app/components/**/*.component.ts", recursive=True)
    fixes_applied = 0
    
    for file_path in component_files:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            lines = content.split('\n')
            modified_lines = []
            changes_made = 0
            
            for line in lines:
                # Fix single slash comments that are not part of import paths or other valid syntax
                # Look for lines that start with whitespace + single slash + space
                if re.match(r'^\s*/ [A-Z]', line) or re.match(r'^\s*/ import', line) or re.match(r'^\s*/ TODO', line):
                    # This looks like a comment line, fix it
                    fixed_line = re.sub(r'^(\s*)/ ', r'\1// ', line)
                    if fixed_line != line:
                        changes_made += 1
                        print(f"  🔧 Fixed comment: {line.strip()} → {fixed_line.strip()}")
                    modified_lines.append(fixed_line)
                else:
                    modified_lines.append(line)
            
            if changes_made > 0:
                new_content = '\n'.join(modified_lines)
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                fixes_applied += 1
                print(f"  ✅ Fixed {changes_made} comments in: {file_path}")
                
        except Exception as e:
            print(f"❌ Error processing {file_path}: {e}")
    
    print(f"🎆 Fixed comment syntax in {fixes_applied} files")
    return fixes_applied

def main():
    print("🔧 FIXING COMMENT SYNTAX ISSUES")
    print("=" * 70)
    
    total_fixes = fix_comment_syntax()
    
    print(f"\n🎆 COMMENT FIXES COMPLETE!")
    print(f"Total files fixed: {total_fixes}")

if __name__ == "__main__":
    main()