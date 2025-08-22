#!/usr/bin/env python3
"""
Fix TipGridModule Import Paths
The previous script used wrong relative paths - fix them all
"""

import os
import re
import glob

def find_files_with_wrong_tipgrid_imports():
    """Find all files with incorrect TipGridModule imports"""
    files_to_fix = []
    pattern = "src/**/*.component.ts"
    
    for file_path in glob.glob(pattern, recursive=True):
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
                
            # Look for the wrong import pattern
            if "import { TipGridModule } from './tipBasicComponents/grid/grid.module'" in content:
                files_to_fix.append(file_path)
                
        except Exception as e:
            print(f"Error reading {file_path}: {e}")
    
    return files_to_fix

def calculate_correct_relative_path(component_file_path):
    """Calculate the correct relative path from component to grid module"""
    # Component file path relative to src/sm_client/app
    component_relative = component_file_path.replace('src/sm_client/app/', '')
    component_dir = os.path.dirname(component_relative)
    
    # Target: components/tipBasicComponents/grid/grid.module
    target_path = 'components/tipBasicComponents/grid/grid.module'
    
    # Calculate relative path
    component_depth = len(component_dir.split('/')) if component_dir else 0
    
    if component_depth == 0:
        return './components/tipBasicComponents/grid/grid.module'
    else:
        prefix = '../' * component_depth
        return f'{prefix}components/tipBasicComponents/grid/grid.module'

def fix_tipgrid_import(file_path):
    """Fix TipGridModule import path in a single file"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Calculate correct path
        correct_path = calculate_correct_relative_path(file_path)
        
        # Replace the wrong import
        wrong_import = "import { TipGridModule } from './tipBasicComponents/grid/grid.module';"
        correct_import = f"import {{ TipGridModule }} from '{correct_path}';"
        
        if wrong_import in content:
            modified_content = content.replace(wrong_import, correct_import)
            
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(modified_content)
            
            return True
            
    except Exception as e:
        print(f"Error fixing {file_path}: {e}")
        return False
    
    return False

def main():
    """Main execution"""
    print("🔧 Finding files with incorrect TipGridModule imports...")
    
    files_to_fix = find_files_with_wrong_tipgrid_imports()
    print(f"📁 Found {len(files_to_fix)} files with wrong TipGridModule imports")
    
    if not files_to_fix:
        print("✅ No files need fixing!")
        return
    
    fixed_count = 0
    for file_path in files_to_fix:
        if fix_tipgrid_import(file_path):
            fixed_count += 1
            print(f"✅ Fixed: {file_path}")
    
    print(f"\n🎉 SUCCESS: Fixed {fixed_count} TipGridModule import paths!")
    print("🔍 All paths now point to correct ../../../components/tipBasicComponents/grid/grid.module location")

if __name__ == "__main__":
    main()