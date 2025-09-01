#!/usr/bin/env python3
"""
Fix missing commas in NgModule imports arrays - final targeted approach
"""

import os
import re
import glob

def fix_final_commas():
    """Fix missing commas with surgical precision"""
    
    files_fixed = 0
    
    for file_path in glob.glob('src/sm_client/app/**/*.module.ts', recursive=True):
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                lines = f.readlines()
            
            modified = False
            
            for i, line in enumerate(lines):
                # Pattern 1: RouterModule.forChild([]) followed by component without comma
                if 'RouterModule.forChild([])' in line and line.strip().endswith(','):
                    # Check next few lines for component without comma
                    for j in range(i+1, min(i+5, len(lines))):
                        next_line = lines[j].strip()
                        if next_line and next_line.endswith('Component') and not next_line.endswith(','):
                            lines[j] = lines[j].rstrip() + ',\n'
                            modified = True
                            break
                
                # Pattern 2: loadComponent line not ending with comma before closing
                if 'loadComponent:' in line and '.then(m => m.Component)' in line:
                    if not line.strip().endswith(',') and i+1 < len(lines):
                        next_line = lines[i+1].strip()
                        if next_line in ['}', '}])', ']):']:
                            lines[i] = lines[i].rstrip() + ',\n'
                            modified = True
            
            if modified:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.writelines(lines)
                files_fixed += 1
                print(f"Fixed commas in {file_path}")
                
        except Exception as e:
            print(f"Error processing {file_path}: {e}")
    
    print(f"\nFixed commas in {files_fixed} module files")

if __name__ == "__main__":
    fix_final_commas()