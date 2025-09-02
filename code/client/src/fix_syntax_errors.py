#!/usr/bin/env python3

import os
import re
import subprocess

def get_typescript_errors():
    """Get TypeScript errors and parse them"""
    try:
        result = subprocess.run(['npx', 'tsc', '--noEmit'], 
                              capture_output=True, text=True, cwd='.')
        return result.stderr
    except Exception as e:
        print(f"Error running TypeScript: {e}")
        return ""

def parse_error_line(error_line):
    """Parse a TypeScript error line to extract file, line, column, and error type"""
    pattern = r'([^(]+)\((\d+),(\d+)\): error (TS\d+): (.+)'
    match = re.match(pattern, error_line)
    if match:
        file_path = match.group(1)
        line_num = int(match.group(2))
        col_num = int(match.group(3))
        error_code = match.group(4)
        error_msg = match.group(5)
        return file_path, line_num, col_num, error_code, error_msg
    return None

def fix_missing_semicolons():
    """Fix missing semicolons based on TypeScript errors"""
    errors_output = get_typescript_errors()
    semicolon_errors = []
    
    for line in errors_output.split('\n'):
        if "TS1005: ';' expected" in line:
            error_info = parse_error_line(line.strip())
            if error_info:
                semicolon_errors.append(error_info)
    
    print(f"Found {len(semicolon_errors)} semicolon errors")
    
    fixed_count = 0
    for file_path, line_num, col_num, error_code, error_msg in semicolon_errors[:10]:  # Fix first 10 as a test
        try:
            # Read the file
            with open(file_path, 'r', encoding='utf-8') as f:
                lines = f.readlines()
            
            if line_num <= len(lines):
                line = lines[line_num - 1]  # Convert to 0-indexed
                
                # Common patterns that need semicolons
                if line.strip().endswith(')') and not line.strip().endswith(');'):
                    # Method call missing semicolon
                    lines[line_num - 1] = line.rstrip() + ';\n'
                    fixed_count += 1
                elif line.strip().endswith('}') and not line.strip().endswith('};') and not line.strip().endswith('} else') and not line.strip().endswith('} catch'):
                    # Possible missing return statement
                    if 'return' not in line and line_num > 1:
                        prev_line = lines[line_num - 2].strip()
                        if not prev_line.endswith(';') and not prev_line.endswith('{') and not prev_line.endswith('}'):
                            lines[line_num - 2] = lines[line_num - 2].rstrip() + ';\n'
                            fixed_count += 1
                
                # Write the file back
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.writelines(lines)
                    
                print(f"Fixed error in {file_path} at line {line_num}")
                
        except Exception as e:
            print(f"Error processing {file_path}: {e}")
    
    print(f"Fixed {fixed_count} semicolon errors")

def fix_missing_commas():
    """Fix missing commas based on TypeScript errors"""
    errors_output = get_typescript_errors()
    comma_errors = []
    
    for line in errors_output.split('\n'):
        if "TS1005: ',' expected" in line:
            error_info = parse_error_line(line.strip())
            if error_info:
                comma_errors.append(error_info)
    
    print(f"Found {len(comma_errors)} comma errors")
    
    fixed_count = 0
    for file_path, line_num, col_num, error_code, error_msg in comma_errors[:5]:  # Fix first 5 as a test
        try:
            # Read the file
            with open(file_path, 'r', encoding='utf-8') as f:
                lines = f.readlines()
            
            if line_num <= len(lines):
                line = lines[line_num - 1]  # Convert to 0-indexed
                
                # Look for missing commas in arrays/objects
                if ']:' in line or '}' in line or ']' in line:
                    # Add comma if line doesn't end with comma and next non-empty line exists
                    if not line.strip().endswith(',') and not line.strip().endswith('{') and not line.strip().endswith(';'):
                        # Check if next line needs a comma before it
                        if line_num < len(lines):
                            next_line = lines[line_num].strip()
                            if (next_line.startswith('{') or next_line.startswith('[') or 
                                next_line.startswith('"') or next_line.startswith("'") or
                                re.match(r'^\w+:', next_line)):
                                lines[line_num - 1] = line.rstrip() + ',\n'
                                fixed_count += 1
                
                # Write the file back
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.writelines(lines)
                    
                print(f"Fixed comma error in {file_path} at line {line_num}")
                
        except Exception as e:
            print(f"Error processing {file_path}: {e}")
    
    print(f"Fixed {fixed_count} comma errors")

if __name__ == "__main__":
    print("Starting systematic TypeScript error fixing...")
    print("Step 1: Fixing missing semicolons...")
    fix_missing_semicolons()
    
    print("\nStep 2: Fixing missing commas...")
    fix_missing_commas()
    
    print("\nDone! Running TypeScript compiler to check results...")
    result = subprocess.run(['npx', 'tsc', '--noEmit'], capture_output=True, text=True)
    
    # Count errors
    total_errors = len([line for line in result.stderr.split('\n') if 'error TS' in line])
    semicolon_errors = len([line for line in result.stderr.split('\n') if "TS1005: ';' expected" in line])
    comma_errors = len([line for line in result.stderr.split('\n') if "TS1005: ',' expected" in line])
    
    print(f"Results after fixes:")
    print(f"Total errors: {total_errors}")
    print(f"Semicolon errors: {semicolon_errors}")
    print(f"Comma errors: {comma_errors}")