#!/usr/bin/env python3
"""
Fix all router.navigate syntax issues systematically
"""

import os
import re
import glob

def fix_router_navigate_issues():
    """Fix various router.navigate syntax patterns"""
    
    patterns_to_fix = [
        # Pattern 1: Double object brackets
        (
            r'router\.navigate\(\[([^]]+)\], \{ queryParams: ([^,{}]+), \{ "([^"]+)": ([^}]+) \} \}',
            r'router.navigate([\1], { queryParams: \2, skipLocationChange: false }'
        ),
        (
            r'router\.navigate\(\[([^]]+)\], \{ queryParams: ([^,{}]+), \{ ([^}]+) \} \}',
            r'router.navigate([\1], { queryParams: \2, skipLocationChange: false }'
        ),
        # Pattern 2: Misplaced closing brackets
        (
            r'router\.navigate\(\[([^]]+)\]\), \{ queryParams: ([^,{}]+), \{([^}]+)\}',
            r'router.navigate([\1], { queryParams: \2, skipLocationChange: false }'
        ),
        # Pattern 3: Extra parentheses and wrong object syntax
        (
            r'router\.navigate\(\[([^]]+)\], \{ queryParams: ([^,{}]+), \{"([^"]+)": "([^"]+)"\} \}',
            r'router.navigate([\1], { queryParams: \2, skipLocationChange: false }'
        ),
    ]
    
    files_processed = 0
    total_fixes = 0
    
    # Find all TypeScript files
    for file_path in glob.glob('src/sm_client/app/**/*.ts', recursive=True):
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            
            # Apply all patterns
            for pattern, replacement in patterns_to_fix:
                content = re.sub(pattern, replacement, content, flags=re.MULTILINE)
            
            # If content changed, write it back
            if content != original_content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                files_processed += 1
                
                # Count fixes
                fixes_in_file = len(re.findall(r'router\.navigate.*skipLocationChange: false', content))
                total_fixes += fixes_in_file
                
                print(f"Fixed {fixes_in_file} router.navigate issues in {file_path}")
                
        except Exception as e:
            print(f"Error processing {file_path}: {e}")
    
    print(f"\nSummary: Fixed router.navigate syntax in {files_processed} files, {total_fixes} total fixes")

if __name__ == "__main__":
    fix_router_navigate_issues()