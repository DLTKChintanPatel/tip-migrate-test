#!/usr/bin/env python3
"""
Fix missing commas in NgModule imports arrays
"""

import os
import re
import glob

def fix_missing_commas():
    """Fix missing commas in NgModule imports"""
    
    files_processed = 0
    total_fixes = 0
    
    # Pattern: RouterModule.forChild([]) followed by component without comma
    patterns = [
        # Pattern 1: Missing comma after RouterModule.forChild([])
        (
            r'(RouterModule\.forChild\(\[\]\))\s*(/\*.*?\*/|//.*?)?\s*\n\s*([A-Z][a-zA-Z]+Component)',
            r'\1,  \2\n        \3'
        ),
        # Pattern 2: Missing comma after loadComponent
        (
            r'(loadComponent: \(\) => import\([^)]+\)\.then\(m => m\.[A-Z][a-zA-Z]+\))\s*\n\s*\]\),\s*\n\s*([A-Z][a-zA-Z]+Component)',
            r'\1\n  }\n]),\n        \2'
        ),
    ]
    
    # Find all module files
    for file_path in glob.glob('src/sm_client/app/**/*.module.ts', recursive=True):
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            
            # Apply patterns
            for pattern, replacement in patterns:
                content = re.sub(pattern, replacement, content, flags=re.MULTILINE | re.DOTALL)
            
            # If content changed, write it back
            if content != original_content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                files_processed += 1
                print(f"Fixed missing commas in {file_path}")
                
        except Exception as e:
            print(f"Error processing {file_path}: {e}")
    
    print(f"\nSummary: Fixed missing commas in {files_processed} module files")

if __name__ == "__main__":
    fix_missing_commas()