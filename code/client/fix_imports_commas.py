#!/usr/bin/env python3
"""
Fix missing commas in imports arrays and NgModule configurations
"""

import os
import re
import glob

def fix_imports_and_ngmodule_commas():
    """Fix missing commas in imports arrays"""
    
    total_fixes = 0
    files_fixed = 0
    
    for file_path in glob.glob('src/sm_client/app/**/*.ts', recursive=True):
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            file_fixes = 0
            
            # Fix 1: Missing comma after component/module name before next component
            # Pattern: SomeComponent\n        AnotherComponent -> SomeComponent,\n        AnotherComponent
            pattern1_count = len(re.findall(r'(\w+Component|\w+Module)\s*\n\s+(\w+Component|\w+Module)', content))
            content = re.sub(
                r'(\w+Component|\w+Module)\s*\n(\s+)(\w+Component|\w+Module)',
                r'\1,\n\2\3',
                content
            )
            file_fixes += pattern1_count
            
            # Fix 2: Missing comma after ] before component name
            # Pattern: forChild([])\n        Component -> forChild([]),\n        Component  
            pattern2_count = len(re.findall(r'(\])\s*\n\s+(\w+Component|\w+Module)', content))
            content = re.sub(
                r'(\])\s*\n(\s+)(\w+Component|\w+Module)',
                r'\1,\n\2\3',
                content
            )
            file_fixes += pattern2_count
            
            # Fix 3: Missing comma after comment that should have comma
            # Pattern: ],  // comment\n        Component -> ],  // comment,\n        Component
            pattern3_count = len(re.findall(r'(\])\s*//[^\n]*\n\s+(\w+Component|\w+Module)', content))
            content = re.sub(
                r'(\])\s*(//[^\n]*)\n(\s+)(\w+Component|\w+Module)',
                r'\1\2,\n\3\4',
                content
            )
            file_fixes += pattern3_count
            
            if content != original_content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                
                if file_fixes > 0:
                    total_fixes += file_fixes
                    files_fixed += 1
                    print(f"✅ Fixed {file_fixes} import comma issues in {file_path}")
                
        except Exception as e:
            print(f"❌ Error processing {file_path}: {e}")
    
    print(f"\nTotal: Fixed {total_fixes} import comma issues in {files_fixed} files")

if __name__ == "__main__":
    fix_imports_and_ngmodule_commas()