#!/usr/bin/env python3
"""
Ultimate comprehensive TypeScript error fix
Apply multiple proven patterns systematically
"""

import os
import re
import glob

def ultimate_fix_file(file_path):
    """Apply comprehensive fixes to a single file"""
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        fixes = 0
        
        # Fix 1: Component decorator syntax
        before_selector = content.count('selector:')
        content = re.sub(r'(selector\s*:\s*[\'"][^\'"]*[\'"])\s*;', r'\1,', content)
        content = re.sub(r'(templateUrl\s*:\s*[\'"][^\'"]*[\'"])\s*;', r'\1,', content)
        content = re.sub(r'(standalone\s*:\s*true)\s*;', r'\1,', content)
        fixes += before_selector - content.count('selector:') 
        
        # Fix 2: Object property semicolons to commas
        content = re.sub(r'("[^"]*")\s*:\s*([^;,}]+);\s*("[^"]*"\s*:)', r'\1: \2, \3', content)
        content = re.sub(r"('[^']*')\s*:\s*([^;,}]+);\s*('[^']*'\s*:)", r'\1: \2, \3', content)
        
        # Fix 3: Function parameter semicolons 
        content = re.sub(r'\(([^)]*),\s*([^)]*)\s*;\s*([^)]*)\s*\)', r'(\1, \2, \3)', content)
        
        # Fix 4: CSS property semicolons in object literals
        content = re.sub(r"('[^']*')\s*:\s*('[^']*')\s*;\s*(\n\s*['}])", r'\1: \2,\3', content)
        
        # Fix 5: Array element semicolons
        content = re.sub(r'("[^"]*")\s*;\s*(\n\s*"[^"]*")', r'\1,\2', content)
        
        # Fix 6: Variable assignment semicolons (conservative)
        content = re.sub(r'(\w+\s*=\s*[^;,\n}]+)\s*;\s*(\w+\s*:)', r'\1,\n    \2', content)
        
        # Fix 7: Missing commas in imports array
        content = re.sub(r'(\w+Component|\w+Module)\s*\n(\s+)(\w+Component|\w+Module)', r'\1,\n\2\3', content)
        
        # Fix 8: Corrupted ternary operators
        content = re.sub(r'(\w+)\s*!\s*:\s*(false|true)', r'\1 ? true : \2', content)
        
        # Fix 9: Router navigate syntax
        content = re.sub(r'this\.router\.navigate\(\[([^\]]+)\]\)\s*,\s*\{([^}]+)\}\s*\)', r'this.router.navigate([\1], { \2 })', content)
        
        # Fix 10: Missing closing parentheses
        content = re.sub(r'([a-zA-Z_$][a-zA-Z0-9_$]*)\(\s*([^)]+)\s*\)\s*\)\s*;', r'\1(\2);', content)
        
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return True
        
        return False
        
    except Exception as e:
        print(f"❌ Error processing {file_path}: {e}")
        return False

def main():
    """Fix all TypeScript files with comprehensive patterns"""
    
    print("🚀 Starting ultimate TypeScript error fix...")
    
    # Get all TypeScript files
    all_files = list(glob.glob('src/sm_client/app/**/*.ts', recursive=True))
    
    files_fixed = 0
    total_files = len(all_files)
    
    for i, file_path in enumerate(all_files, 1):
        if ultimate_fix_file(file_path):
            files_fixed += 1
        
        # Progress update every 100 files
        if i % 100 == 0:
            progress_pct = (i / total_files) * 100
            print(f"Progress: {progress_pct:.1f}% ({i}/{total_files} files), {files_fixed} files fixed")
    
    print(f"\n✅ Processed {total_files} files, fixed {files_fixed} files")
    
    # Final error check
    result = subprocess.run(['bash', '-c', 'npx tsc --noEmit --skipLibCheck 2>&1 | grep ": error " | wc -l'], 
                           capture_output=True, text=True, cwd='.')
    final_errors = int(result.stdout.strip()) if result.stdout.strip().isdigit() else "unknown"
    
    print(f"🎯 Final error count: {final_errors}")

if __name__ == "__main__":
    main()