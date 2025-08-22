#!/usr/bin/env python3
"""
FINAL COMMENT SYNTAX FIXES
Fix remaining single slash comments that are causing TypeScript syntax errors
"""

import os
import re
import glob

def fix_final_comment_syntax():
    """Fix remaining single slash comments causing TypeScript errors"""
    print("🔧 FIXING FINAL COMMENT SYNTAX ISSUES")
    
    component_files = glob.glob("src/sm_client/app/components/**/*.component.ts", recursive=True)
    fixes_applied = 0
    
    for file_path in component_files:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            changes_made = 0
            
            # Fix specific patterns that are causing TypeScript errors
            patterns_to_fix = [
                # Pattern: /Load default config
                (r'/Load default config', '//Load default config'),
                # Pattern: /Must be same as
                (r'/Must be same as', '//Must be same as'),
                # Pattern: /set some defaults
                (r'/set some defaults', '//set some defaults'),
                # Pattern: /clear out
                (r'(\s+)/clear out', r'\1//clear out'),
                # Pattern: /this.method
                (r'(\s+)/this\.', r'\1//this.'),
                # Pattern: /navigation
                (r'(\s+)/navigation', r'\1//navigation'),
                # Pattern: /since double click
                (r'(\s+)/ since double click', r'\1// since double click'),
                # Pattern: single slash followed by space and text (but not imports or strings)
                (r'(\s+)/\s+([A-Za-z])', r'\1// \2'),
                # Pattern: /deselecting the selected
                (r'/deselecting the selected', '//deselecting the selected'),
                # Pattern: /let dataGrid
                (r'/(\s*)let ', r'//\1let '),
                # Pattern: /dataGrid.refresh
                (r'/(\s*)([a-zA-Z_$][a-zA-Z0-9_$]*\.)', r'//\1\2'),
                # Pattern: /} at end of line  
                (r'(\s+)/\s*}', r'\1//}'),
                # Pattern: /if (condition)
                (r'/(\s*)if\s*\(', r'//\1if ('),
                # Pattern: /var or /let declarations
                (r'/(\s*)(var|let|const)\s+', r'//\1\2 '),
            ]
            
            for pattern, replacement in patterns_to_fix:
                if re.search(pattern, content):
                    new_content = re.sub(pattern, replacement, content)
                    if new_content != content:
                        changes_count = len(re.findall(pattern, content))
                        changes_made += changes_count
                        content = new_content
                        print(f"  🔧 Fixed pattern '{pattern}' ({changes_count} occurrences) in {file_path}")
            
            if changes_made > 0:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                fixes_applied += 1
                print(f"  ✅ Fixed {changes_made} final comment syntax issues in: {file_path}")
                
        except Exception as e:
            print(f"❌ Error processing {file_path}: {e}")
    
    print(f"🎆 Fixed final comment syntax in {fixes_applied} files")
    return fixes_applied

def main():
    print("🔧 FIXING FINAL COMMENT SYNTAX ISSUES")
    print("=" * 70)
    
    total_fixes = fix_final_comment_syntax()
    
    print(f"\n🎆 FINAL COMMENT FIXES COMPLETE!")
    print(f"Total files fixed: {total_fixes}")

if __name__ == "__main__":
    main()