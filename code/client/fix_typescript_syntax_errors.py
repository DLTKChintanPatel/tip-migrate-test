#!/usr/bin/env python3
"""
FIX TYPESCRIPT SYNTAX ERRORS
Systematically fix missing semicolons, commas, braces, and other syntax issues
"""

import os
import re
import subprocess

def get_syntax_error_files():
    """Get files with specific TypeScript syntax errors"""
    try:
        result = subprocess.run([
            'bash', '-c',
            'npx tsc --noEmit --skipLibCheck 2>&1 | grep "error TS1005\\|error TS1068\\|error TS1136" | head -50'
        ], capture_output=True, text=True, timeout=180)
        
        error_files = {}
        for line in result.stdout.strip().split('\n'):
            if line.strip() and '.ts(' in line:
                # Parse: src/path/file.ts(87,45): error TS1005: ';' expected.
                parts = line.split('(')
                if len(parts) >= 2:
                    file_path = parts[0].strip()
                    line_col = parts[1].split(')')[0]
                    line_num = int(line_col.split(',')[0])
                    error_desc = line.split(': error ')[1] if ': error ' in line else ''
                    
                    if file_path not in error_files:
                        error_files[file_path] = []
                    error_files[file_path].append((line_num, error_desc))
        
        return error_files
    except Exception as e:
        print(f"❌ Error getting syntax error files: {e}")
        return {}

def fix_syntax_errors(file_path, error_info_list):
    """Fix syntax errors in a specific file"""
    if not os.path.exists(file_path):
        return 0, f"File not found: {file_path}"
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            lines = f.readlines()
        
        changes_made = 0
        
        # Sort errors by line number (descending to avoid line number shifts)
        error_info_list.sort(key=lambda x: x[0], reverse=True)
        
        for line_num, error_desc in error_info_list:
            if line_num <= len(lines):
                line_idx = line_num - 1  # Convert to 0-based index
                original_line = lines[line_idx]
                modified_line = original_line.rstrip()
                
                # Fix based on error type
                if "';' expected" in error_desc:
                    # Add missing semicolon
                    if not modified_line.endswith(';') and not modified_line.endswith('{') and not modified_line.endswith('}'):
                        modified_line += ';'
                        changes_made += 1
                
                elif "',' expected" in error_desc:
                    # Add missing comma - be very careful here
                    if not modified_line.endswith(',') and not modified_line.endswith(';'):
                        # Check if next line starts with } or similar
                        next_line_idx = line_idx + 1
                        if next_line_idx < len(lines):
                            next_line = lines[next_line_idx].strip()
                            if not next_line.startswith('}') and not next_line.startswith(')') and not next_line.startswith('];'):
                                modified_line += ','
                                changes_made += 1
                
                elif "Property assignment expected" in error_desc:
                    # Fix object property syntax issues
                    # Look for patterns like: key value instead of key: value
                    if ':' not in modified_line and '=' not in modified_line:
                        # Try to find property assignment pattern
                        match = re.search(r'(\w+)\s+(\w+)', modified_line.strip())
                        if match:
                            prop_name = match.group(1)
                            prop_value = match.group(2)
                            modified_line = re.sub(r'(\w+)\s+(\w+)', f'{prop_name}: {prop_value}', modified_line)
                            changes_made += 1
                
                elif "Unexpected token" in error_desc or "constructor, method, accessor, or property was expected" in error_desc:
                    # Fix unexpected tokens - often caused by malformed syntax
                    # Remove or fix problematic characters
                    stripped = modified_line.strip()
                    if stripped.startswith('};') or stripped.startswith('};'):
                        modified_line = modified_line.replace('};', '}')
                        changes_made += 1
                    elif stripped == ';' and line_idx > 0:
                        # Remove standalone semicolon
                        modified_line = ''
                        changes_made += 1
                
                # Update the line if changed
                if modified_line != original_line.rstrip():
                    lines[line_idx] = modified_line + '\n'
        
        # Additional cleanup pass
        # Fix common syntax patterns
        content = ''.join(lines)
        original_content = content
        
        # Fix missing semicolons after variable declarations
        content = re.sub(r'^(\s*\w+\s*=\s*[^;]+)$', r'\1;', content, flags=re.MULTILINE)
        
        # Fix missing commas in object literals
        lines = content.split('\n')
        fixed_lines = []
        
        for i, line in enumerate(lines):
            stripped = line.strip()
            
            # Skip empty lines and comments
            if not stripped or stripped.startswith('//') or stripped.startswith('/*'):
                fixed_lines.append(line)
                continue
            
            # Check for object property that needs comma
            if ':' in stripped and not stripped.endswith(',') and not stripped.endswith(';') and not stripped.endswith('{') and not stripped.endswith('}'):
                # Look ahead to see if we need a comma
                if i < len(lines) - 1:
                    next_line = lines[i + 1].strip() if i + 1 < len(lines) else ''
                    # Add comma if next line is another property or starts with a word
                    if (next_line and 
                        not next_line.startswith('}') and 
                        not next_line.startswith(')') and 
                        not next_line.startswith('//') and
                        not next_line.startswith('/*') and
                        (re.match(r'^\w+:', next_line) or re.match(r'^"[^"]+"\s*:', next_line))):
                        line += ','
                        changes_made += 1
            
            fixed_lines.append(line)
        
        content = '\n'.join(fixed_lines)
        
        if content != original_content:
            changes_made += 1
        
        if changes_made > 0:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return changes_made, "success"
        else:
            return 0, "no changes needed"
            
    except Exception as e:
        return 0, f"Error: {str(e)}"

def main():
    print("🔧 FIXING TYPESCRIPT SYNTAX ERRORS")
    print("=" * 70)
    
    print("🔍 Identifying syntax error files...")
    error_files = get_syntax_error_files()
    
    if not error_files:
        print("✅ No syntax error files found!")
        return
    
    print(f"📋 Found {len(error_files)} files with syntax errors")
    
    total_changes = 0
    successful_fixes = 0
    
    for file_path, error_info_list in error_files.items():
        print(f"🔧 Fixing {file_path} ({len(error_info_list)} errors)...")
        changes, status = fix_syntax_errors(file_path, error_info_list)
        
        if "success" in status:
            print(f"  ✅ Fixed {changes} issues")
            total_changes += changes
            successful_fixes += 1
        elif changes == 0 and "no changes" in status:
            print(f"  ℹ️ No changes needed")
        else:
            print(f"  ❌ {status}")
    
    print(f"\n🎆 SYNTAX ERROR FIX COMPLETE!")
    print(f"  📊 Files processed: {len(error_files)}")
    print(f"  ✅ Successful fixes: {successful_fixes}")
    print(f"  🔧 Total changes made: {total_changes}")
    
    # Check final error count
    print(f"\n📊 Checking TypeScript error count...")
    try:
        result = subprocess.run([
            'bash', '-c',
            'npx tsc --noEmit --skipLibCheck 2>&1 | grep -c "error TS"'
        ], capture_output=True, text=True, timeout=120)
        
        if result.stdout.strip():
            error_count = int(result.stdout.strip())
            print(f"📊 Current TypeScript error count: {error_count}")
            
            # Show breakdown of remaining error types
            print(f"\n📋 Top remaining error types:")
            result2 = subprocess.run([
                'bash', '-c',
                'npx tsc --noEmit --skipLibCheck 2>&1 | grep "error TS" | cut -d":" -f4 | cut -d" " -f2-4 | sort | uniq -c | sort -nr | head -5'
            ], capture_output=True, text=True, timeout=60)
            
            if result2.stdout.strip():
                for line in result2.stdout.strip().split('\n'):
                    if line.strip():
                        print(f"  {line}")
        
    except Exception as e:
        print(f"❌ Could not count final errors: {e}")

if __name__ == "__main__":
    main()