#!/usr/bin/env python3
"""
Script to fix CM Type constructor Router parameter issues
Fixes TS2554: Expected 5 arguments, but got 4 errors
"""

import os
import re
import subprocess

def get_files_needing_fix():
    """Get files that need router parameter fixes"""
    result = subprocess.run(
        ["npx", "tsc", "--noEmit"],
        capture_output=True,
        text=True,
        cwd="/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client"
    )
    
    files = []
    for line in result.stderr.split('\n'):
        if 'TS2554' in line and 'Expected 5 arguments, but got 4' in line and 'cmType' in line:
            file_path = line.split('(')[0]
            files.append(file_path)
    
    return files

def fix_file(file_path):
    """Fix constructor in a single file"""
    if not os.path.exists(file_path):
        print(f"File not found: {file_path}")
        return False
    
    with open(file_path, 'r') as f:
        content = f.read()
    
    # Check if Router is already imported
    if 'import { Router' not in content and 'from \'@angular/router\'' not in content:
        # Add Router import after the first import from @angular/core
        content = re.sub(
            r'(import {[^}]*} from ["\']@angular/core["\'];)',
            r'\1\nimport { Router } from \'@angular/router\';',
            content
        )
    elif 'RouterModule' in content and 'Router' not in content.split('RouterModule')[0]:
        # Add Router to existing RouterModule import
        content = re.sub(
            r'import { RouterModule } from ["\']@angular/router["\'];',
            r'import { Router, RouterModule } from \'@angular/router\';',
            content
        )
    
    # Fix constructor calls - find patterns like super("...", ..., ..., ...) and add router
    content = re.sub(
        r'(\s+constructor\([^)]+tipSharedService: TipSharedService)\) {\s*\n(\s+super\([^)]+tipSharedService)\);',
        r'\1, router: Router) {\n\2, router);',
        content
    )
    
    with open(file_path, 'w') as f:
        f.write(content)
    
    print(f"Fixed: {file_path}")
    return True

def main():
    print("Finding CM Type files that need Router parameter fixes...")
    files = get_files_needing_fix()
    
    print(f"Found {len(files)} files to fix:")
    for file_path in files:
        print(f"  {file_path}")
    
    print("\nFixing files...")
    for file_path in files:
        try:
            fix_file(file_path)
        except Exception as e:
            print(f"Error fixing {file_path}: {e}")
    
    print("Done!")

if __name__ == "__main__":
    main()