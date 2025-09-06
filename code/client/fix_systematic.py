#!/usr/bin/env python3
"""
Systematic fix for the most common TypeScript error patterns
"""

import os
import re
import glob
import subprocess

def get_error_count():
    """Get current TypeScript error count"""
    result = subprocess.run(['bash', '-c', 'npx tsc --noEmit --skipLibCheck 2>&1 | grep ": error " | wc -l'], 
                           capture_output=True, text=True, cwd='.')
    return int(result.stdout.strip()) if result.stdout.strip().isdigit() else 0

def fix_systematic_errors():
    """Apply systematic fixes to reduce error count"""
    
    print(f"Starting error count: {get_error_count()}")
    
    total_files_fixed = 0
    batch_size = 100
    
    all_files = list(glob.glob('src/sm_client/app/**/*.ts', recursive=True))
    
    for i in range(0, len(all_files), batch_size):
        batch_files = all_files[i:i + batch_size]
        batch_fixes = 0
        
        for file_path in batch_files:
            if fix_file_systematic(file_path):
                batch_fixes += 1
        
        total_files_fixed += batch_fixes
        
        if batch_fixes > 0:
            current_errors = get_error_count()
            print(f"Batch {i//batch_size + 1}: Fixed {batch_fixes} files, {current_errors} errors remaining")
    
    final_errors = get_error_count()
    print(f"\n🎯 Final result: Fixed {total_files_fixed} files, {final_errors} errors remaining")

def fix_file_systematic(file_path):
    """Apply systematic fixes to a single file"""
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Fix 1: Function parameter semicolons - very conservative
        # Pattern: function(param1, param2; param3) -> function(param1, param2, param3)
        content = re.sub(r'(\w+)\s*,\s*(\w+)\s*;\s*(\w+)\s*\)', r'\1, \2, \3)', content)
        
        # Fix 2: Variable declarations with semicolon instead of comma
        # Pattern: let a = 1; b = 2 -> let a = 1, b = 2
        content = re.sub(r'(let|const|var)\s+(\w+)\s*=\s*([^;,\n]+);\s*(\w+)\s*=', r'\1 \2 = \3, \4 =', content)
        
        # Fix 3: Array string elements with semicolon
        # Pattern: ["item1"; "item2"] -> ["item1", "item2"]
        content = re.sub(r'("[^"]*")\s*;\s*("[^"]*")', r'\1, \2', content)
        content = re.sub(r"('[^']*')\s*;\s*('[^']*')", r'\1, \2', content)
        
        # Fix 4: Missing closing parentheses with extra ones
        # Pattern: function(args)) -> function(args)
        content = re.sub(r'(\w+\([^)]*\))\s*\)\s*;', r'\1;', content)
        
        # Fix 5: Object method calls with semicolon in parameters
        # Pattern: obj.method(param1; param2) -> obj.method(param1, param2)
        content = re.sub(r'(\w+\([^)]*[^,])\s*;\s*([^)]+\))', r'\1, \2', content)
        
        # Fix 6: CSS-like object properties (very conservative)
        # Only fix in obvious CSS contexts
        if 'css(' in content or '.css({' in content:
            content = re.sub(r"('[^']*')\s*:\s*('[^']*')\s*;\s*\n", r"\1: \2,\n", content)
        
        # Fix 7: Import statement issues
        # Pattern: import { A; B } -> import { A, B }
        content = re.sub(r'import\s*\{\s*([^}]*)\s*;\s*([^}]*)\s*\}', r'import { \1, \2 }', content)
        
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return True
        
        return False
        
    except Exception as e:
        print(f"❌ Error processing {file_path}: {e}")
        return False

if __name__ == "__main__":
    fix_systematic_errors()