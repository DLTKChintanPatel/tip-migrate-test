#!/usr/bin/env python3
"""
Script to fix BaseComponentController constructor calls that are missing router parameter
"""
import re
import subprocess
import sys
from pathlib import Path

def get_files_with_constructor_errors():
    """Get all files with 'Expected 6 arguments, but got 5' errors"""
    try:
        result = subprocess.run(
            ["npx", "tsc", "--noEmit", "--pretty", "false"],
            capture_output=True,
            text=True,
            cwd="/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client"
        )
        
        files = set()
        for line in result.stderr.split('\n'):
            if "Expected 6 arguments, but got 5" in line:
                file_path = line.split('(')[0]
                if file_path.startswith('src/'):
                    files.add(file_path)
        
        return list(files)
    except Exception as e:
        print(f"Error getting TypeScript errors: {e}")
        return []

def fix_constructor_in_file(file_path):
    """Fix constructor in a single file"""
    full_path = Path("/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client") / file_path
    
    if not full_path.exists():
        return False
    
    try:
        with open(full_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Check if Router import exists
        has_router_import = 'import { Router }' in content or 'import.*Router.*@angular/router' in content
        
        # Add Router import if missing
        if not has_router_import:
            if 'from \'@angular/router\'' in content:
                # Add Router to existing import
                content = re.sub(
                    r'import { ([^}]*) } from \'@angular/router\'',
                    r'import { Router, \1 } from \'@angular/router\'',
                    content
                )
            else:
                # Add new import line
                import_lines = []
                other_lines = []
                in_imports = True
                
                for line in content.split('\n'):
                    if line.strip().startswith('import ') and in_imports:
                        import_lines.append(line)
                    else:
                        if line.strip() and not line.strip().startswith('//'):
                            in_imports = False
                        other_lines.append(line)
                
                import_lines.append("import { Router } from '@angular/router';")
                content = '\n'.join(import_lines + other_lines)
        
        # Find and fix constructor
        constructor_pattern = r'constructor\(([^{]*?)\)\s*{'
        match = re.search(constructor_pattern, content, re.DOTALL)
        
        if match:
            params = match.group(1).strip()
            if 'router: Router' not in params:
                # Add router parameter
                if params.endswith(','):
                    new_params = params + ' router: Router'
                else:
                    new_params = params + ', router: Router'
                
                content = content.replace(match.group(0), f'constructor({new_params}) {{')
        
        # Fix super() call
        super_pattern = r'super\(([^)]*?)\);'
        match = re.search(super_pattern, content)
        
        if match:
            super_args = match.group(1).strip()
            if not super_args.endswith(', router'):
                new_super_args = super_args + ', router'
                content = content.replace(match.group(0), f'super({new_super_args});')
        
        # Write back if changed
        if content != original_content:
            with open(full_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return True
        
        return False
        
    except Exception as e:
        print(f"Error fixing {file_path}: {e}")
        return False

def main():
    print("Getting files with constructor errors...")
    files = get_files_with_constructor_errors()
    
    print(f"Found {len(files)} files to fix")
    
    fixed_count = 0
    for i, file_path in enumerate(files):
        if i % 50 == 0:
            print(f"Progress: {i}/{len(files)}")
        
        if fix_constructor_in_file(file_path):
            fixed_count += 1
    
    print(f"Fixed {fixed_count} files")

if __name__ == "__main__":
    main()