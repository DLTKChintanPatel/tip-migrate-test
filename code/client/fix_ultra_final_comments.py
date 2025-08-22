#!/usr/bin/env python3
"""
ULTRA FINAL COMMENT FIX
Last comprehensive pass to fix all remaining single slash comment issues
"""

import os
import re
import subprocess

def get_all_remaining_errors():
    """Get all remaining 'Unterminated regular expression literal' errors"""
    try:
        result = subprocess.run([
            'bash', '-c',
            'npx tsc --noEmit --skipLibCheck 2>&1 | grep "Unterminated regular expression literal"'
        ], capture_output=True, text=True, timeout=180)
        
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
        print(f"❌ Error getting all remaining errors: {e}")
        return {}

def ultra_fix_file(file_path, error_lines):
    """Ultra-aggressive fix for remaining comment syntax errors"""
    if not os.path.exists(file_path):
        return 0, f"File not found: {file_path}"
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        changes_made = 0
        
        # Ultra-comprehensive regex patterns for single slash comments
        ultra_patterns = [
            # Basic single slash patterns at start of line
            (r'^(\s*)/ ', r'\1// '),
            (r'^(\s*)/([A-Za-z0-9_$@#%])', r'\1//\2'),
            
            # Single slash patterns in middle of line
            (r'(\s+)/ ([A-Za-z0-9_$])', r'\1// \2'),
            (r'(\s+)/([A-Za-z0-9_$@#%])', r'\1//\2'),
            
            # Single slash followed by specific characters that trigger regex interpretation
            (r'/\*', r'///*'),  # Avoid breaking /* comments
            (r'(\s+)/ \*', r'\1// *'),  # Fix space before *
            (r'(\s+)/\$', r'\1//\$'),
            (r'(\s+)/@', r'\1//@'),
            (r'(\s+)/#', r'\1//#'),
            (r'(\s+)/\.', r'\1//.'),
            (r'(\s+)/\[', r'\1//['),
            (r'(\s+)/\(', r'\1//('),
            (r'(\s+)/\)', r'\1//)'),
            (r'(\s+)/\{', r'\1//{'),
            (r'(\s+)/\}', r'\1//}'),
            
            # Single slash with common words that trigger regex interpretation
            (r'/([Tt]he )', r'//\1'),
            (r'/([Aa]nd )', r'//\1'),
            (r'/([Oo]r )', r'//\1'),
            (r'/([Tt]his )', r'//\1'),
            (r'/([Tt]hat )', r'//\1'),
            (r'/([Ii]t )', r'//\1'),
            (r'/([Ww]hen )', r'//\1'),
            (r'/([Ii]f )', r'//\1'),
            (r'/([Ff]or )', r'//\1'),
            (r'/([Ww]ith )', r'//\1'),
            (r'/([Ff]rom )', r'//\1'),
            (r'/([Tt]o )', r'//\1'),
            (r'/([Aa]s )', r'//\1'),
            (r'/([Ii]n )', r'//\1'),
            (r'/([Oo]n )', r'//\1'),
            (r'/([Aa]t )', r'//\1'),
            (r'/([Bb]y )', r'//\1'),
            (r'/([Oo]f )', r'//\1'),
            
            # Single slash followed by common programming terms
            (r'/([Ll]oad)', r'//\1'),
            (r'/([Ss]ave)', r'//\1'),
            (r'/([Gg]et)', r'//\1'),
            (r'/([Ss]et)', r'//\1'),
            (r'/([Cc]reate)', r'//\1'),
            (r'/([Dd]elete)', r'//\1'),
            (r'/([Uu]pdate)', r'//\1'),
            (r'/([Ii]nsert)', r'//\1'),
            (r'/([Rr]emove)', r'//\1'),
            (r'/([Cc]lear)', r'//\1'),
            (r'/([Rr]eset)', r'//\1'),
            (r'/([Ii]nitialize)', r'//\1'),
            (r'/([Ss]etup)', r'//\1'),
            (r'/([Cc]leanup)', r'//\1'),
            (r'/([Pp]rocess)', r'//\1'),
            (r'/([Hh]andle)', r'//\1'),
            (r'/([Cc]heck)', r'//\1'),
            (r'/([Vv]alidate)', r'//\1'),
            (r'/([Vv]erify)', r'//\1'),
            
            # Single slash with numbers or special sequences
            (r'/(\d)', r'//\1'),
            (r'/([A-Z]{2,})', r'//\1'),  # All caps words
            (r'/([a-z]{3,})', r'//\1'),  # Long lowercase words
            
            # Catch-all for any remaining single slash at word boundaries
            (r'(\s)/(\w)', r'\1//\2'),
            (r'^/(\w)', r'//\1'),
            
            # Ultimate fallback: any single slash not followed by another slash or asterisk
            (r'(\s+)/(?![/*])', r'\1//'),
            (r'^/(?![/*])', r'//'),
        ]
        
        # Apply all patterns
        for old_pattern, new_pattern in ultra_patterns:
            try:
                matches = re.findall(old_pattern, content, re.MULTILINE)
                if matches:
                    content = re.sub(old_pattern, new_pattern, content, flags=re.MULTILINE)
                    changes_made += len(matches)
            except re.error:
                # Skip patterns that cause regex errors
                continue
        
        # Line-by-line ultra-aggressive approach
        lines = content.split('\n')
        fixed_lines = []
        
        for i, line in enumerate(lines):
            original_line = line
            
            # Check if this line number is in our error list
            if (i + 1) in error_lines:
                # Ultra-aggressive fix for this specific line
                if '/' in line and '//' not in line and '/*' not in line:
                    # Look for single slash patterns
                    # Pattern 1: Single slash at start of line
                    if re.match(r'^\s*/', line):
                        line = re.sub(r'^(\s*)/', r'\1//', line)
                        changes_made += 1
                    # Pattern 2: Single slash after whitespace
                    elif re.search(r'\s/', line):
                        line = re.sub(r'(\s)/', r'\1//', line)
                        changes_made += 1
                    # Pattern 3: Any other single slash not part of // or /*
                    else:
                        line = re.sub(r'/(?![/*])', r'//', line)
                        if line != original_line:
                            changes_made += 1
            
            fixed_lines.append(line)
        
        if changes_made > 0:
            content = '\n'.join(fixed_lines)
            
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return changes_made, "success"
        else:
            return 0, "no changes needed"
            
    except Exception as e:
        return 0, f"Error: {str(e)}"

def main():
    print("🔧 ULTRA FINAL COMMENT SYNTAX FIX")
    print("=" * 70)
    
    print("🔍 Getting ALL remaining regex literal errors...")
    error_files = get_all_remaining_errors()
    
    if not error_files:
        print("✅ No more regex literal errors found!")
        return
    
    print(f"📋 Found {len(error_files)} files with remaining errors")
    print(f"📋 Total error locations: {sum(len(lines) for lines in error_files.values())}")
    
    total_changes = 0
    successful_fixes = 0
    
    for file_path, error_lines in error_files.items():
        print(f"🔧 Ultra-fixing {file_path} ({len(error_lines)} errors)...")
        changes, status = ultra_fix_file(file_path, error_lines)
        
        if "success" in status:
            print(f"  ✅ Fixed {changes} issues")
            total_changes += changes
            successful_fixes += 1
        elif changes == 0 and "no changes" in status:
            print(f"  ℹ️ No changes needed")
        else:
            print(f"  ❌ {status}")
    
    print(f"\n🎆 ULTRA FINAL FIX COMPLETE!")
    print(f"  📊 Files processed: {len(error_files)}")
    print(f"  ✅ Successful fixes: {successful_fixes}")
    print(f"  🔧 Total changes made: {total_changes}")
    
    # Final error count check
    print(f"\n📊 Checking final TypeScript error count...")
    try:
        result = subprocess.run([
            'bash', '-c',
            'npx tsc --noEmit --skipLibCheck 2>&1 | grep -c "error TS"'
        ], capture_output=True, text=True, timeout=120)
        
        if result.stdout.strip():
            error_count = int(result.stdout.strip())
            print(f"📊 Final TypeScript error count: {error_count}")
            
            # Check regex literal errors
            result2 = subprocess.run([
                'bash', '-c',
                'npx tsc --noEmit --skipLibCheck 2>&1 | grep -c "Unterminated regular expression literal"'
            ], capture_output=True, text=True, timeout=60)
            
            if result2.stdout.strip():
                regex_errors = int(result2.stdout.strip())
                print(f"📊 Remaining regex literal errors: {regex_errors}")
                
            # Show other error types
            print(f"\n📋 Top remaining error types:")
            result3 = subprocess.run([
                'bash', '-c',
                'npx tsc --noEmit --skipLibCheck 2>&1 | grep "error TS" | cut -d":" -f4 | cut -d" " -f2-4 | sort | uniq -c | sort -nr | head -5'
            ], capture_output=True, text=True, timeout=60)
            
            if result3.stdout.strip():
                for line in result3.stdout.strip().split('\n'):
                    if line.strip():
                        print(f"  {line}")
        
    except Exception as e:
        print(f"❌ Could not count final errors: {e}")

if __name__ == "__main__":
    main()