#!/usr/bin/env python3
"""
Fix Lodash Imports Script
Replaces 'import lodash from 'lodash'' with 'import * as lodash from 'lodash''
for Angular 20 ES module compatibility
"""

import os
import re
import sys

def fix_lodash_imports(root_dir):
    """Fix lodash imports in all TypeScript files"""
    
    files_changed = 0
    total_replacements = 0
    
    # Pattern to match: import lodash from 'lodash'
    # Handles various whitespace and quote variations
    pattern = r"import\s+lodash\s+from\s+['\"]lodash['\"]"
    replacement = "import * as lodash from 'lodash'"
    
    print(f"🔍 Scanning for lodash imports in: {root_dir}")
    print(f"📝 Pattern: {pattern}")
    print(f"🔄 Replacement: {replacement}")
    print("-" * 60)
    
    # Walk through all files
    for dirpath, dirnames, filenames in os.walk(root_dir):
        # Skip node_modules and other irrelevant directories
        dirnames[:] = [d for d in dirnames if d not in ['node_modules', '.git', 'dist', 'build']]
        
        for filename in filenames:
            if filename.endswith('.ts'):
                filepath = os.path.join(dirpath, filename)
                
                try:
                    # Read file
                    with open(filepath, 'r', encoding='utf-8') as f:
                        content = f.read()
                    
                    # Check if file contains the problematic import
                    if re.search(pattern, content, re.IGNORECASE):
                        # Make replacement
                        new_content, count = re.subn(pattern, replacement, content, flags=re.IGNORECASE)
                        
                        if count > 0:
                            # Write back to file
                            with open(filepath, 'w', encoding='utf-8') as f:
                                f.write(new_content)
                            
                            files_changed += 1
                            total_replacements += count
                            
                            # Show relative path for cleaner output
                            rel_path = os.path.relpath(filepath, root_dir)
                            print(f"✅ Fixed {count} import(s) in: {rel_path}")
                
                except Exception as e:
                    rel_path = os.path.relpath(filepath, root_dir)
                    print(f"❌ Error processing {rel_path}: {str(e)}")
    
    print("-" * 60)
    print(f"📊 SUMMARY:")
    print(f"   Files changed: {files_changed}")
    print(f"   Total replacements: {total_replacements}")
    print(f"✅ Lodash import fix complete!")
    
    return files_changed, total_replacements

def main():
    """Main function"""
    
    # Get the source directory
    if len(sys.argv) > 1:
        src_dir = sys.argv[1]
    else:
        # Default to current directory's src folder
        current_dir = os.path.dirname(os.path.abspath(__file__))
        src_dir = os.path.join(current_dir, 'src')
    
    if not os.path.exists(src_dir):
        print(f"❌ Error: Directory '{src_dir}' does not exist!")
        print(f"Usage: python fix_lodash_imports.py [src_directory]")
        sys.exit(1)
    
    print("🚀 Angular 20 Lodash Import Fixer")
    print("=" * 60)
    
    files_changed, total_replacements = fix_lodash_imports(src_dir)
    
    if total_replacements > 0:
        print(f"\n🎉 SUCCESS: Fixed {total_replacements} lodash imports in {files_changed} files!")
        print("   This should resolve many Angular 20 ES module compatibility errors.")
    else:
        print("\n📝 No lodash imports found that needed fixing.")

if __name__ == "__main__":
    main()