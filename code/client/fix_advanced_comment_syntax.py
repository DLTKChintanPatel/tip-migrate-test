#!/usr/bin/env python3
"""
ADVANCED COMMENT SYNTAX FIXES
Fix all variations of single slash comments causing TypeScript syntax errors
"""

import os
import re
import glob

def fix_advanced_comment_syntax():
    """Fix all single slash comment variations that cause TypeScript syntax errors"""
    print("🔧 FIXING ADVANCED COMMENT SYNTAX ISSUES")
    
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
            
            for line_num, line in enumerate(lines, 1):
                original_line = line
                
                # Pattern 1: Comments starting with whitespace + single slash
                if re.match(r'^\s*/ ', line):
                    line = re.sub(r'^(\s*)/ ', r'\1// ', line)
                    if line != original_line:
                        changes_made += 1
                        print(f"  🔧 Line {line_num}: {original_line.strip()} → {line.strip()}")
                
                # Pattern 2: Inline single slash comments (but not in strings or import paths)
                elif '/ ' in line and not line.strip().startswith('import') and not '"' in line.split('/ ')[0]:
                    # Look for comments that are clearly meant to be comments
                    if re.search(r'(?<![/\*\"])\s/ [A-Z]', line) or re.search(r'(?<![/\*\"])\s/ TODO', line):
                        line = re.sub(r'(?<![/\*\"])\s/ ', ' // ', line)
                        if line != original_line:
                            changes_made += 1
                            print(f"  🔧 Line {line_num}: Inline comment fixed")
                
                # Pattern 3: Single slash at start of line followed by specific patterns
                elif re.match(r'^/ [A-Z]', line) or re.match(r'^/ TODO', line) or re.match(r'^/ import', line):
                    line = re.sub(r'^/ ', '// ', line)
                    if line != original_line:
                        changes_made += 1
                        print(f"  🔧 Line {line_num}: {original_line.strip()} → {line.strip()}")
                
                # Pattern 4: Common single slash comment patterns
                elif line.strip() == '/clear out specific instructions domain' or \
                     line.strip().startswith('/this.') or \
                     line.strip().startswith('/clear') or \
                     line.strip().startswith('/navigation') or \
                     line.strip().startswith('/ this.') or \
                     line.strip().startswith('/ since double click'):
                    line = '//' + line[1:]
                    if line != original_line:
                        changes_made += 1
                        print(f"  🔧 Line {line_num}: {original_line.strip()} → {line.strip()}")
                
                # Pattern 5: Single slash followed by space and lowercase (likely comments)
                elif re.match(r'^\s*/\s[a-z]', line):
                    line = re.sub(r'^(\s*)/\s', r'\1// ', line)
                    if line != original_line:
                        changes_made += 1
                        print(f"  🔧 Line {line_num}: {original_line.strip()} → {line.strip()}")
                
                modified_lines.append(line)
            
            if changes_made > 0:
                new_content = '\n'.join(modified_lines)
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                fixes_applied += 1
                print(f"  ✅ Fixed {changes_made} comments in: {file_path}")
                
        except Exception as e:
            print(f"❌ Error processing {file_path}: {e}")
    
    print(f"🎆 Fixed advanced comment syntax in {fixes_applied} files")
    return fixes_applied

def main():
    print("🔧 FIXING ADVANCED COMMENT SYNTAX ISSUES")
    print("=" * 70)
    
    total_fixes = fix_advanced_comment_syntax()
    
    print(f"\n🎆 ADVANCED COMMENT FIXES COMPLETE!")
    print(f"Total files fixed: {total_fixes}")

if __name__ == "__main__":
    main()