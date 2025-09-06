#!/usr/bin/env python3
"""
Fix TS1146 errors by adding missing class declarations to module files
"""

import os
import re
import subprocess

def get_ts1146_files():
    """Get files with TS1146 Declaration expected errors"""
    result = subprocess.run(
        ["npx", "tsc", "--noEmit"],
        capture_output=True,
        text=True,
        cwd="/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client"
    )
    
    files = set()
    for line in result.stderr.split('\n'):
        if 'TS1146' in line and 'Declaration expected' in line:
            file_path = line.split('(')[0]
            if file_path and '.module.ts' in file_path:
                files.add(file_path)
    
    return list(files)

def get_module_class_name(file_path):
    """Generate a module class name from file path"""
    filename = os.path.basename(file_path).replace('.module.ts', '')
    
    # Convert filename to PascalCase and add Module suffix
    parts = filename.replace('-', ' ').replace('_', ' ').split()
    class_name = ''.join(word.capitalize() for word in parts) + 'Module'
    return class_name

def fix_module_file(file_path):
    """Fix a module file by adding missing class declaration"""
    try:
        with open(file_path, 'r') as f:
            content = f.read()
        
        # Check if file ends with just @NgModule({...}) without class
        if content.strip().endswith('})') and 'class ' not in content.split('@NgModule')[1]:
            class_name = get_module_class_name(file_path)
            
            # Add class declaration and export
            content = content.rstrip() + f'\nclass {class_name} {{}};\n\nexport {{ {class_name} }};'
            
            with open(file_path, 'w') as f:
                f.write(content)
            
            print(f"✓ Fixed {file_path} - added {class_name}")
            return True
        else:
            print(f"⚠ File {file_path} doesn't match expected pattern")
            return False
            
    except Exception as e:
        print(f"✗ Error fixing {file_path}: {e}")
        return False

def main():
    print("Finding TS1146 Declaration expected errors...")
    files = get_ts1146_files()
    
    if not files:
        print("No TS1146 errors found!")
        return
    
    print(f"Found {len(files)} files with TS1146 errors:")
    for file_path in files:
        print(f"  {file_path}")
    
    print("\nFixing files...")
    fixed_count = 0
    
    for file_path in files:
        if fix_module_file(file_path):
            fixed_count += 1
    
    print(f"\n✓ Fixed {fixed_count} out of {len(files)} files")

if __name__ == "__main__":
    main()