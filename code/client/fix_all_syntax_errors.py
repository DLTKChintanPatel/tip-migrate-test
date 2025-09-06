#!/usr/bin/env python3
"""
Fix all remaining syntax errors in module files
"""

import os
import re
import subprocess
import glob

def fix_module_endings():
    """Find and fix all .module.ts files that end with just @NgModule without class"""
    
    # Find all module files
    module_files = glob.glob('/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src/sm_client/app/components/**/*.module.ts', recursive=True)
    
    fixed_count = 0
    
    for file_path in module_files:
        try:
            with open(file_path, 'r') as f:
                content = f.read()
            
            # Check if file ends with just @NgModule({...}) without class
            stripped = content.strip()
            if (stripped.endswith('})') and 
                '@NgModule' in content and 
                'class ' not in content.split('@NgModule')[-1] and
                'export class' not in content.split('@NgModule')[-1]):
                
                # Generate class name from filename
                filename = os.path.basename(file_path).replace('.module.ts', '')
                parts = filename.replace('-', ' ').replace('_', ' ').split()
                class_name = ''.join(word.capitalize() for word in parts) + 'Module'
                
                # Add class declaration and export
                new_content = stripped + f'\\nexport class {class_name} {{}}'
                
                with open(file_path, 'w') as f:
                    f.write(new_content)
                
                print(f"✓ Fixed {file_path} - added {class_name}")
                fixed_count += 1
                
        except Exception as e:
            print(f"✗ Error processing {file_path}: {e}")
    
    return fixed_count

def fix_empty_paths():
    """Fix RouterModule.forChild([{ path: '' }]) entries that are incomplete"""
    
    module_files = glob.glob('/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src/sm_client/app/components/**/*.module.ts', recursive=True)
    
    fixed_count = 0
    
    for file_path in module_files:
        try:
            with open(file_path, 'r') as f:
                content = f.read()
            
            # Fix incomplete router configurations
            original = content
            
            # Pattern 1: Fix { path: '' } to { path: '', loadComponent: ... }
            content = re.sub(
                r"\\{\\s*path:\\s*'',\\s*\\}",
                "{ path: '', redirectTo: '', pathMatch: 'full' }",
                content
            )
            
            if content != original:
                with open(file_path, 'w') as f:
                    f.write(content)
                print(f"✓ Fixed router config in {file_path}")
                fixed_count += 1
                
        except Exception as e:
            print(f"✗ Error fixing router in {file_path}: {e}")
    
    return fixed_count

def main():
    print("Fixing all module syntax errors...")
    
    print("\\n1. Fixing missing class declarations...")
    class_fixes = fix_module_endings()
    
    print("\\n2. Fixing incomplete router configurations...")
    router_fixes = fix_empty_paths()
    
    total_fixes = class_fixes + router_fixes
    print(f"\\n✓ Total fixes applied: {total_fixes}")
    
    # Check remaining errors
    print("\\nChecking remaining TypeScript errors...")
    result = subprocess.run(
        ["npx", "tsc", "--noEmit"],
        capture_output=True,
        text=True,
        cwd="/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client"
    )
    
    error_count = len([line for line in result.stderr.split('\\n') if 'error TS' in line])
    print(f"Remaining TypeScript errors: {error_count}")

if __name__ == "__main__":
    main()