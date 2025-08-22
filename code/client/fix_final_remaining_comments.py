#!/usr/bin/env python3
"""
FIX FINAL REMAINING COMMENT SYNTAX ERRORS
Ultra-specific fix for the last single slash comment patterns that weren't caught
"""

import os
import re
import subprocess

def get_files_with_specific_errors():
    """Get files with specific line numbers that have 'Unterminated regular expression literal' errors"""
    try:
        result = subprocess.run([
            'bash', '-c',
            'npx tsc --noEmit --skipLibCheck 2>&1 | grep "Unterminated regular expression literal" | head -100'
        ], capture_output=True, text=True, timeout=120)
        
        error_files = {}
        for line in result.stdout.strip().split('\n'):
            if line.strip() and '.ts(' in line:
                # Parse: src/path/file.ts(87,45): error TS1161: Unterminated regular expression literal.
                parts = line.split('(')
                if len(parts) >= 2:
                    file_path = parts[0].strip()
                    line_col = parts[1].split(')')[0]
                    line_num = int(line_col.split(',')[0])
                    
                    if file_path not in error_files:
                        error_files[file_path] = []
                    error_files[file_path].append(line_num)
        
        return error_files
    except Exception as e:
        print(f"❌ Error getting specific error files: {e}")
        return {}

def fix_specific_lines(file_path, error_lines):
    """Fix specific lines in a file that have comment syntax errors"""
    if not os.path.exists(file_path):
        return 0, f"File not found: {file_path}"
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            lines = f.readlines()
        
        changes_made = 0
        
        for line_num in error_lines:
            if line_num <= len(lines):
                line_idx = line_num - 1  # Convert to 0-based index
                original_line = lines[line_idx]
                modified_line = original_line
                
                # Ultra-specific patterns that cause "Unterminated regular expression literal"
                patterns = [
                    # Pattern: Single slash followed by any character that could be mistaken for regex
                    (r'^(\s*)/ ', r'\1// '),
                    (r'^(\s*)/([A-Za-z0-9_$])', r'\1//\2'),
                    (r'(\s+)/ ', r'\1// '),
                    (r'(\s+)/([A-Za-z0-9_$])', r'\1//\2'),
                    # Pattern: Single slash that looks like division but is actually a comment
                    (r'/([A-Z][a-z]+)', r'//\1'),
                    (r'/([a-z]+)', r'//\2'),
                    # Pattern: Single slash with special context that TypeScript interprets as regex
                    (r'(\s+)/(\w)', r'\1//\2'),
                    (r'(\s+)/\$', r'\1//\$'),
                    (r'(\s+)/@', r'\1//@'),
                    (r'(\s+)/#', r'\1//#'),
                    # Pattern: Lines that have single slash in context that creates regex interpretation
                    (r'/ ', r'// '),
                    (r'/\t', r'//\t'),
                    (r'/\n', r'//\n'),
                ]
                
                for old_pattern, new_pattern in patterns:
                    if re.search(old_pattern, modified_line):
                        new_line = re.sub(old_pattern, new_pattern, modified_line)
                        if new_line != modified_line:
                            modified_line = new_line
                            changes_made += 1
                            break
                
                # If none of the patterns matched, try a brute-force approach
                if modified_line == original_line and '/' in modified_line:
                    # Look for single slash that's not part of //, /*, or valid division
                    if not re.search(r'(//|/\*|\w\s*/\s*\w)', modified_line):
                        # This is likely a problematic single slash
                        modified_line = re.sub(r'(\s+)/(?![/*])', r'\1//', modified_line)
                        if modified_line != original_line:
                            changes_made += 1
                
                lines[line_idx] = modified_line
        
        if changes_made > 0:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.writelines(lines)
            return changes_made, "success"
        else:
            return 0, "no changes needed"
            
    except Exception as e:
        return 0, f"Error: {str(e)}"

def main():
    print("🔧 FIXING FINAL REMAINING COMMENT SYNTAX ERRORS")
    print("=" * 70)
    
    print("🔍 Identifying specific error locations...")
    error_files = get_files_with_specific_errors()
    
    if not error_files:
        print("✅ No specific error files found!")
        return
    
    print(f"📋 Found {len(error_files)} files with specific errors")
    
    total_changes = 0
    successful_fixes = 0
    
    for file_path, error_lines in error_files.items():
        print(f"🔧 Processing {file_path} (lines: {error_lines})...")
        changes, status = fix_specific_lines(file_path, error_lines)
        
        if "success" in status:
            print(f"  ✅ Fixed {changes} issues")
            total_changes += changes
            successful_fixes += 1
        elif changes == 0 and "no changes" in status:
            print(f"  ℹ️ No changes needed")
        else:
            print(f"  ❌ {status}")
    
    print(f"\n🎆 TARGETED COMMENT FIX COMPLETE!")
    print(f"  📊 Files processed: {len(error_files)}")
    print(f"  ✅ Successful fixes: {successful_fixes}")
    print(f"  🔧 Total changes made: {total_changes}")
    
    # Check final error count
    print(f"\n📊 Checking final TypeScript error count...")
    try:
        result = subprocess.run([
            'bash', '-c',
            'npx tsc --noEmit --skipLibCheck 2>&1 | grep -c "error TS"'
        ], capture_output=True, text=True, timeout=60)
        
        if result.stdout.strip():
            error_count = int(result.stdout.strip())
            print(f"📊 Final TypeScript error count: {error_count}")
            
            # Check if we eliminated the regex literal errors
            result2 = subprocess.run([
                'bash', '-c',
                'npx tsc --noEmit --skipLibCheck 2>&1 | grep -c "Unterminated regular expression literal"'
            ], capture_output=True, text=True, timeout=60)
            
            if result2.stdout.strip():
                regex_errors = int(result2.stdout.strip())
                print(f"📊 Remaining regex literal errors: {regex_errors}")
        
    except Exception as e:
        print(f"❌ Could not count final errors: {e}")

if __name__ == "__main__":
    main()