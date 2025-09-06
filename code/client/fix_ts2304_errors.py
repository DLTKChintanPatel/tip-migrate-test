#!/usr/bin/env python3
"""
Fix TS2304 errors by removing component references from module imports when using lazy loading
"""

import os
import re
import subprocess

def get_ts2304_files():
    """Get files with TS2304 errors"""
    result = subprocess.run(
        ["npx", "tsc", "--noEmit"],
        capture_output=True,
        text=True,
        cwd="/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client"
    )
    
    files = []
    for line in result.stderr.split('\n'):
        if 'TS2304' in line and 'Cannot find name' in line and '.module.ts' in line:
            file_path = line.split('(')[0]
            component_name = line.split("Cannot find name '")[1].split("'")[0] if "Cannot find name '" in line else None
            if file_path and component_name:
                files.append((file_path, component_name))
    
    return files

def fix_module_file(file_path, component_name):
    """Fix a module file by removing component reference from imports"""
    try:
        with open(file_path, 'r') as f:
            content = f.read()
        
        # Remove component from imports array - handle various patterns
        patterns_to_try = [
            # Pattern 1: component at end with comma before
            rf',\s*\n?\s*{re.escape(component_name)}\s*\n?',
            # Pattern 2: component with comma after
            rf'{re.escape(component_name)}\s*,\s*\n?',
            # Pattern 3: component by itself
            rf'\s*{re.escape(component_name)}\s*',
        ]
        
        original_content = content
        for pattern in patterns_to_try:
            content = re.sub(pattern, '', content)
            if content != original_content:
                break
        
        if content != original_content:
            # Clean up any double commas or empty lines
            content = re.sub(r',\s*,', ',', content)
            content = re.sub(r',\s*\]', '\n    ]', content)
            
            with open(file_path, 'w') as f:
                f.write(content)
            print(f"✓ Fixed {file_path} - removed {component_name}")
            return True
        else:
            print(f"⚠ No changes made to {file_path} for {component_name}")
            return False
            
    except Exception as e:
        print(f"✗ Error fixing {file_path}: {e}")
        return False

def main():
    print("Finding TS2304 errors...")
    files = get_ts2304_files()
    
    if not files:
        print("No TS2304 errors found!")
        return
    
    print(f"Found {len(files)} TS2304 errors to fix:")
    for file_path, component_name in files:
        print(f"  {file_path}: {component_name}")
    
    print("\nFixing files...")
    fixed_count = 0
    
    for file_path, component_name in files:
        if fix_module_file(file_path, component_name):
            fixed_count += 1
    
    print(f"\n✓ Fixed {fixed_count} out of {len(files)} errors")

if __name__ == "__main__":
    main()