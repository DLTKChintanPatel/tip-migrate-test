#!/usr/bin/env python3

import os
import re
import glob

def fix_array_patterns():
    """Fix the )_array pattern in TypeScript files"""
    pattern = r'\)_array'
    replacement = ')._array'
    
    fixed_count = 0
    
    # Find all TypeScript files
    for ts_file in glob.glob('sm_client/**/*.ts', recursive=True):
        try:
            with open(ts_file, 'r', encoding='utf-8', errors='ignore') as f:
                content = f.read()
            
            if ')_array' in content:
                new_content = re.sub(pattern, replacement, content)
                if new_content != content:
                    with open(ts_file, 'w', encoding='utf-8') as f:
                        f.write(new_content)
                    print(f"Fixed _array patterns in: {ts_file}")
                    fixed_count += 1
                    
        except Exception as e:
            print(f"Error processing {ts_file}: {e}")
    
    print(f"Fixed _array patterns in {fixed_count} files")
    return fixed_count

def fix_simple_semicolons():
    """Fix simple missing semicolons - method calls ending with ) should end with );"""
    fixed_count = 0
    
    # Focus on common patterns like .method() that should be .method();
    pattern = r'^(\s*)([^/\n]*\.[\w_]+\([^;{}]*\))\s*$'
    
    for ts_file in glob.glob('sm_client/**/*.ts', recursive=True):
        try:
            with open(ts_file, 'r', encoding='utf-8', errors='ignore') as f:
                lines = f.readlines()
            
            modified = False
            for i, line in enumerate(lines):
                # Skip comments and lines that already end with semicolon
                if line.strip().startswith('//') or line.strip().endswith(';') or line.strip().endswith('{') or line.strip().endswith('}'):
                    continue
                
                # Look for method calls that should end with semicolon
                if re.match(r'^\s*[^/\n]*\.\w+\([^;{}]*\)\s*$', line):
                    if not any(keyword in line for keyword in ['if', 'while', 'for', 'catch', 'function', '/*', '*/']):
                        lines[i] = line.rstrip() + ';\n'
                        modified = True
                        fixed_count += 1
            
            if modified:
                with open(ts_file, 'w', encoding='utf-8') as f:
                    f.writelines(lines)
                print(f"Fixed semicolons in: {ts_file}")
                    
        except Exception as e:
            print(f"Error processing {ts_file}: {e}")
    
    print(f"Fixed semicolons in {fixed_count} locations")
    return fixed_count

if __name__ == "__main__":
    print("Starting simple TypeScript error fixes...")
    
    array_fixes = fix_array_patterns()
    semicolon_fixes = fix_simple_semicolons()
    
    print(f"\nTotal fixes applied:")
    print(f"- Array pattern fixes: {array_fixes}")
    print(f"- Semicolon fixes: {semicolon_fixes}")
    print(f"- Total: {array_fixes + semicolon_fixes}")
    
    print("\nRunning TypeScript compiler to check results...")
    os.system("npx tsc --noEmit > /tmp/ts_errors.txt 2>&1")
    
    with open('/tmp/ts_errors.txt', 'r') as f:
        error_output = f.read()
    
    total_errors = len([line for line in error_output.split('\n') if 'error TS' in line])
    semicolon_errors = len([line for line in error_output.split('\n') if "TS1005: ';' expected" in line])
    comma_errors = len([line for line in error_output.split('\n') if "TS1005: ',' expected" in line])
    
    print(f"\nResults after fixes:")
    print(f"Total errors: {total_errors}")
    print(f"Semicolon errors: {semicolon_errors}")
    print(f"Comma errors: {comma_errors}")