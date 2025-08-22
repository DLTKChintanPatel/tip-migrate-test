#!/usr/bin/env python3
"""
Fix incorrect import paths in standalone components
The previous script used incorrect relative paths - need to fix them
"""

import os
import re
from pathlib import Path

def get_correct_path(from_file, target_module):
    """Calculate correct relative path from component to target module"""
    from_dir = os.path.dirname(from_file)
    
    # Known module locations
    module_paths = {
        'TipGridModule': 'src/sm_client/app/components/tipBasicComponents/grid/grid.module',
        'TipDownloadFileModule': 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module'
    }
    
    if target_module not in module_paths:
        return None
    
    target_path = module_paths[target_module]
    
    # Calculate relative path
    try:
        rel_path = os.path.relpath(target_path, from_dir)
        # Ensure it starts with './' or '../'
        if not rel_path.startswith('.'):
            rel_path = './' + rel_path
        return rel_path
    except:
        return None

def fix_import_path(file_path, wrong_import, target_module):
    """Fix incorrect import path in a file"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
    except:
        return False, "Could not read file"
    
    correct_path = get_correct_path(file_path, target_module)
    if not correct_path:
        return False, "Could not determine correct path"
    
    # Replace the import statement
    correct_import = f"import {{ {target_module} }} from '{correct_path}';"
    
    if wrong_import in content:
        new_content = content.replace(wrong_import, correct_import)
        
        try:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(new_content)
            return True, f"Fixed path: {correct_path}"
        except Exception as e:
            return False, f"Error writing file: {str(e)}"
    
    return False, "Import not found"

def fix_all_paths():
    """Find and fix all incorrect import paths"""
    fixed_count = 0
    
    print("🔧 Fixing incorrect import paths in standalone components...")
    print("=" * 80)
    
    # Common incorrect patterns to fix
    patterns_to_fix = [
        (r"import \{ TipGridModule \} from ['\"]\.\.\/.*?grid\/grid\.module['\"];", 'TipGridModule'),
        (r"import \{ TipDownloadFileModule \} from ['\"]\.\.\/.*?tip-download-file\/tip-download-file\.module['\"];", 'TipDownloadFileModule')
    ]
    
    for root, dirs, files in os.walk('src'):
        for file in files:
            if file.endswith('.component.ts'):
                file_path = os.path.join(root, file)
                
                try:
                    with open(file_path, 'r', encoding='utf-8') as f:
                        content = f.read()
                except:
                    continue
                
                file_changed = False
                
                for pattern, module_name in patterns_to_fix:
                    matches = re.findall(pattern, content)
                    if matches:
                        # Get correct path
                        correct_path = get_correct_path(file_path, module_name)
                        if correct_path:
                            correct_import = f"import {{ {module_name} }} from '{correct_path}';"
                            new_content = re.sub(pattern, correct_import, content)
                            
                            if new_content != content:
                                content = new_content
                                file_changed = True
                
                if file_changed:
                    try:
                        with open(file_path, 'w', encoding='utf-8') as f:
                            f.write(content)
                        print(f"✅ Fixed: {file_path}")
                        fixed_count += 1
                    except Exception as e:
                        print(f"⚠️  Error: {file_path} - {str(e)}")
    
    print("=" * 80)
    print(f"🎯 Path fixes complete!")
    print(f"✅ Fixed: {fixed_count} components")
    print(f"🚀 Ready to test TypeScript compilation!")

if __name__ == "__main__":
    fix_all_paths()