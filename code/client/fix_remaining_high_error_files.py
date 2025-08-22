#!/usr/bin/env python3
"""
FIX REMAINING HIGH ERROR FILES
Fix TypeScript syntax errors in multiple high-error files systematically
"""

import os
import re
import subprocess

def get_high_error_files():
    """Get list of files with highest error counts"""
    try:
        result = subprocess.run([
            'bash', '-c',
            'npx tsc --noEmit --skipLibCheck 2>&1 | grep "error TS" | cut -d\'(\' -f1 | sort | uniq -c | sort -nr | head -20'
        ], capture_output=True, text=True, timeout=120)
        
        high_error_files = []
        for line in result.stdout.strip().split('\n'):
            if line.strip():
                parts = line.strip().split()
                if len(parts) >= 2:
                    error_count = int(parts[0])
                    file_path = ' '.join(parts[1:])
                    if error_count > 100:  # Only process files with >100 errors
                        high_error_files.append((error_count, file_path))
        
        return high_error_files[:10]  # Top 10 files
    except Exception as e:
        print(f"❌ Error getting high error files: {e}")
        return []

def fix_file_syntax_errors(file_path):
    """Fix syntax errors in a single file"""
    if not os.path.exists(file_path):
        return 0, f"File not found: {file_path}"
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        changes_made = 0
        
        # Comprehensive single slash comment fix patterns
        patterns_to_fix = [
            # Basic single slash patterns
            (r'^(\s*)/ ', r'\1// '),  # Start of line
            (r'(?<![/\*\"])(\s+)/ ([A-Za-z])', r'\1// \2'),  # Middle of line with letter
            (r'(\s+)/([A-Z])', r'\1//\2'),  # Capital letters
            (r'(\s+)/(\s*[a-z])', r'\1//\2'),  # Lowercase letters
            (r'(\s+)/(\d)', r'\1//\2'),  # Numbers
            (r'(\s+)/\$', r'\1//\$'),  # Dollar signs
            (r'(\s+)/this\.', r'\1//this.'),  # this. patterns
            
            # Common comment patterns
            (r'/Load default', r'//Load default'),
            (r'/Must be same', r'//Must be same'),
            (r'/clear out', r'//clear out'),
            (r'/navigation', r'//navigation'),
            (r'/TODO:', r'//TODO:'),
            (r'/FIXME:', r'//FIXME:'),
            (r'/NOTE:', r'//NOTE:'),
            (r'/HACK:', r'//HACK:'),
            (r'/DEBUG:', r'//DEBUG:'),
            (r'/End of', r'//End of'),
            (r'/Beginning of', r'//Beginning of'),
            (r'/Start of', r'//Start of'),
            
            # Action words
            (r'/Initialize', r'//Initialize'),
            (r'/Setup', r'//Setup'),
            (r'/Cleanup', r'//Cleanup'),
            (r'/Check', r'//Check'),
            (r'/Validate', r'//Validate'),
            (r'/Process', r'//Process'),
            (r'/Update', r'//Update'),
            (r'/Create', r'//Create'),
            (r'/Delete', r'//Delete'),
            (r'/Save', r'//Save'),
            (r'/Get', r'//Get'),
            (r'/Set', r'//Set'),
            (r'/Handle', r'//Handle'),
            (r'/Fix', r'//Fix'),
            (r'/Event', r'//Event'),
            (r'/Function', r'//Function'),
            (r'/Method', r'//Method'),
            (r'/Component', r'//Component'),
            (r'/Service', r'//Service'),
            (r'/Controller', r'//Controller'),
            (r'/Directive', r'//Directive'),
            (r'/Filter', r'//Filter'),
            (r'/Factory', r'//Factory'),
            (r'/Provider', r'//Provider'),
            
            # Keywords
            (r'/if ', r'//if '),
            (r'/for ', r'//for '),
            (r'/while ', r'//while '),
            (r'/return ', r'//return '),
            (r'/var ', r'//var '),
            (r'/let ', r'//let '),
            (r'/const ', r'//const '),
            (r'/function ', r'//function '),
            (r'/class ', r'//class '),
            (r'/interface ', r'//interface '),
            (r'/type ', r'//type '),
            (r'/import ', r'//import '),
            (r'/export ', r'//export '),
            
            # Single slash followed by common words
            (r'/([Tt]he )', r'//\1'),
            (r'/([Aa]nd )', r'//\1'),
            (r'/([Tt]his )', r'//\1'),
            (r'/([Ww]hen )', r'//\1'),
            (r'/([Ii]f )', r'//\1'),
            (r'/([Ff]or )', r'//\1'),
        ]
        
        for old_pattern, new_pattern in patterns_to_fix:
            matches = re.findall(old_pattern, content, re.MULTILINE)
            if matches:
                content = re.sub(old_pattern, new_pattern, content, flags=re.MULTILINE)
                changes_made += len(matches)
        
        # Fix remaining single slashes that look like comments
        # Look for lines that start with optional whitespace, then single slash, then word characters
        remaining_pattern = re.compile(r'^(\s*)/([A-Za-z0-9_$])', re.MULTILINE)
        remaining_matches = remaining_pattern.findall(content)
        if remaining_matches:
            content = remaining_pattern.sub(r'\1//\2', content)
            changes_made += len(remaining_matches)
        
        if changes_made > 0:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return changes_made, "success"
        else:
            return 0, "no changes needed"
            
    except Exception as e:
        return 0, f"Error: {str(e)}"

def main():
    print("🔧 FIXING REMAINING HIGH ERROR FILES")
    print("=" * 70)
    
    print("🔍 Identifying high error files...")
    high_error_files = get_high_error_files()
    
    if not high_error_files:
        print("❌ Could not identify high error files")
        return
    
    print(f"📋 Found {len(high_error_files)} high error files to process:")
    for error_count, file_path in high_error_files:
        print(f"  {error_count:4d} errors: {file_path}")
    
    total_changes = 0
    successful_fixes = 0
    
    for error_count, file_path in high_error_files:
        print(f"\n🔧 Processing {file_path}...")
        changes, status = fix_file_syntax_errors(file_path)
        
        if "success" in status:
            print(f"  ✅ Fixed {changes} issues")
            total_changes += changes
            successful_fixes += 1
        elif changes == 0 and "no changes" in status:
            print(f"  ℹ️ No changes needed")
        else:
            print(f"  ❌ {status}")
    
    print(f"\n🎆 BATCH PROCESSING COMPLETE!")
    print(f"  📊 Files processed: {len(high_error_files)}")
    print(f"  ✅ Successful fixes: {successful_fixes}")
    print(f"  🔧 Total changes made: {total_changes}")
    
    # Check final error count
    print(f"\n📊 Checking final error count...")
    try:
        result = subprocess.run([
            'bash', '-c',
            'npx tsc --noEmit --skipLibCheck 2>&1 | grep -c "error TS"'
        ], capture_output=True, text=True, timeout=60)
        
        if result.stdout.strip():
            error_count = int(result.stdout.strip())
            print(f"📊 Final TypeScript error count: {error_count}")
        
    except Exception as e:
        print(f"❌ Could not count final errors: {e}")

if __name__ == "__main__":
    main()