#!/usr/bin/env python3
"""
Script to fix module component import errors systematically.
Fixes:
1. Missing component imports 
2. Incorrect loadComponent references using "m.Component"
"""

import os
import re
import glob
import subprocess

def get_component_class_name_from_file(component_file_path):
    """Extract the component class name from a component file."""
    try:
        with open(component_file_path, 'r') as f:
            content = f.read()
            # Look for export class ComponentName extends BaseComponentController
            match = re.search(r'export class (\w+Component)', content)
            if match:
                return match.group(1)
    except FileNotFoundError:
        print(f"Component file not found: {component_file_path}")
    return None

def fix_module_file(module_file_path):
    """Fix a single module file."""
    print(f"Processing: {module_file_path}")
    
    try:
        with open(module_file_path, 'r') as f:
            content = f.read()
        
        # Get the directory of the module file
        module_dir = os.path.dirname(module_file_path)
        module_name = os.path.basename(module_dir)
        
        # Find the corresponding component file
        component_file_path = os.path.join(module_dir, f"{module_name}.component.ts")
        
        # Get the correct component class name
        component_class = get_component_class_name_from_file(component_file_path)
        
        if not component_class:
            print(f"  Could not determine component class for {module_file_path}")
            return False
            
        print(f"  Found component class: {component_class}")
        
        # Check if we need to add the import
        import_line = f"import {{ {component_class} }} from './{module_name}.component';"
        if import_line not in content:
            # Find the last import line and add our import after it
            lines = content.split('\n')
            last_import_index = -1
            for i, line in enumerate(lines):
                if line.strip().startswith('import ') and 'from ' in line:
                    last_import_index = i
            
            if last_import_index >= 0:
                lines.insert(last_import_index + 1, import_line)
                content = '\n'.join(lines)
                print(f"  Added import: {import_line}")
        
        # Fix the loadComponent reference
        old_pattern = r"loadComponent: \(\) => import\('\.\/.*\.component'\)\.then\(m => m\.Component\)"
        new_replacement = f"loadComponent: () => import('./{module_name}.component').then(m => m.{component_class})"
        
        if re.search(old_pattern, content):
            content = re.sub(old_pattern, new_replacement, content)
            print(f"  Fixed loadComponent reference to use {component_class}")
        
        # Remove the incorrect component from imports array (if present)
        # This pattern looks for the component reference in the imports array
        import_array_pattern = r"(,\s*\n?\s*)" + re.escape(component_class) + r"(\s*\n?\s*\],?)"
        content = re.sub(import_array_pattern, r"\2", content)
        
        # Also handle case where it's the last item without comma
        import_array_pattern2 = r"(,\s*\n?\s*)" + re.escape(component_class) + r"(\s*\n?\s*\]\s*)"
        content = re.sub(import_array_pattern2, r"\n    ]\n", content)
        
        # Write the fixed content back
        with open(module_file_path, 'w') as f:
            f.write(content)
        
        print(f"  ✓ Fixed {module_file_path}")
        return True
        
    except Exception as e:
        print(f"  ✗ Error processing {module_file_path}: {str(e)}")
        return False

def main():
    """Main function to find and fix all problematic module files."""
    
    # Find all module files with m.Component pattern
    cmd = ["grep", "-r", "-l", "m\\.Component", 
           "/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src/sm_client/app/components/"]
    
    try:
        result = subprocess.run(cmd, capture_output=True, text=True, check=True)
        problematic_files = [f.strip() for f in result.stdout.strip().split('\n') if f.strip()]
    except subprocess.CalledProcessError:
        print("No files found with m.Component pattern")
        return
    
    print(f"Found {len(problematic_files)} files with m.Component pattern")
    
    fixed_count = 0
    
    for file_path in problematic_files:
        if fix_module_file(file_path):
            fixed_count += 1
    
    print(f"\n✓ Successfully fixed {fixed_count} out of {len(problematic_files)} files")
    
    # Show any remaining files that couldn't be fixed
    remaining_files = len(problematic_files) - fixed_count
    if remaining_files > 0:
        print(f"⚠ {remaining_files} files still need manual attention")

if __name__ == "__main__":
    main()