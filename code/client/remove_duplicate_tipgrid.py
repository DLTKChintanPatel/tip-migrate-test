#!/usr/bin/env python3
"""
Remove Duplicate TipGridModule Imports
Many files have both GridModule and TipGridModule pointing to the same module
"""

import os
import re
import glob

def fix_duplicate_tipgrid_imports(file_path):
    """Remove duplicate TipGridModule when GridModule already exists"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Check if file has both GridModule and TipGridModule imports
        has_gridmodule = 'import { GridModule }' in content
        has_tipgridmodule = 'import { TipGridModule }' in content
        
        if has_gridmodule and has_tipgridmodule:
            # Remove the TipGridModule import line
            content = re.sub(r'\nimport \{ TipGridModule \} from \'[^\']+\';\n', '\n', content)
            
            # Remove TipGridModule from imports array, handling various formats
            patterns = [
                r',\s*TipGridModule\s*\]',  # ', TipGridModule]'
                r'TipGridModule\s*,',       # 'TipGridModule,'
                r',\s*TipGridModule\s*,',   # ', TipGridModule,'
                r'TipGridModule\s*\]',      # 'TipGridModule]' (if first/only)
            ]
            
            for pattern in patterns:
                if re.search(pattern, content):
                    if pattern.endswith('\\]'):  # If ending with ], replace differently
                        content = re.sub(pattern, ']', content)
                    else:
                        content = re.sub(pattern, '', content)
                    break
            
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            
            return True
            
    except Exception as e:
        print(f"Error fixing {file_path}: {e}")
        return False
    
    return False

def main():
    """Main execution"""
    print("🔧 Removing duplicate TipGridModule imports...")
    
    pattern = "src/**/*.component.ts"
    fixed_count = 0
    
    for file_path in glob.glob(pattern, recursive=True):
        if fix_duplicate_tipgrid_imports(file_path):
            fixed_count += 1
            print(f"✅ Fixed: {file_path}")
    
    print(f"\n🎉 SUCCESS: Removed duplicate TipGridModule from {fixed_count} files!")
    print("🔍 Now all components use only GridModule (the correct import)")

if __name__ == "__main__":
    main()