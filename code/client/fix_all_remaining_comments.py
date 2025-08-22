#!/usr/bin/env python3
"""
FIX ALL REMAINING COMMENT SYNTAX ERRORS
Comprehensive fix for all single slash comment syntax errors across the entire codebase
"""

import os
import re
import subprocess
from pathlib import Path

def find_files_with_comment_errors():
    """Find all TypeScript files with 'Unterminated regular expression literal' errors"""
    try:
        result = subprocess.run([
            'bash', '-c',
            'npx tsc --noEmit --skipLibCheck 2>&1 | grep "Unterminated regular expression literal" | cut -d\'(\' -f1 | sort | uniq'
        ], capture_output=True, text=True, timeout=180)
        
        files_with_errors = []
        for line in result.stdout.strip().split('\n'):
            if line.strip() and line.endswith('.ts'):
                files_with_errors.append(line.strip())
        
        return files_with_errors
    except Exception as e:
        print(f"❌ Error finding files with comment errors: {e}")
        return []

def fix_file_comments(file_path):
    """Fix all comment syntax errors in a single file"""
    if not os.path.exists(file_path):
        return 0, f"File not found: {file_path}"
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        changes_made = 0
        
        # Comprehensive patterns for single slash comment fixes
        comment_patterns = [
            # Basic patterns
            (r'^(\s*)/ ', r'\1// '),  # Start of line with space
            (r'^(\s*)/([A-Za-z0-9_$])', r'\1//\2'),  # Start of line without space
            (r'(?<![/\*\"])(\s+)/ ([A-Za-z0-9])', r'\1// \2'),  # Middle with space
            (r'(?<![/\*\"])(\s+)/([A-Za-z0-9_$])', r'\1//\2'),  # Middle without space
            
            # Pattern for single slash followed by uppercase word
            (r'(\s+)/([A-Z][a-z]+)', r'\1//\2'),
            
            # Pattern for single slash followed by lowercase word
            (r'(\s+)/([a-z]+)', r'\1//\2'),
            
            # Pattern for single slash followed by numbers
            (r'(\s+)/(\d+)', r'\1//\2'),
            
            # Pattern for single slash followed by special characters
            (r'(\s+)/\$', r'\1//\$'),
            (r'(\s+)/@', r'\1//@'),
            (r'(\s+)/#', r'\1//#'),
            
            # Specific common comment patterns
            (r'/TODO', r'//TODO'),
            (r'/FIXME', r'//FIXME'),
            (r'/NOTE', r'//NOTE'),
            (r'/HACK', r'//HACK'),
            (r'/DEBUG', r'//DEBUG'),
            (r'/XXX', r'//XXX'),
            (r'/REVIEW', r'//REVIEW'),
            (r'/BUG', r'//BUG'),
            (r'/TEMP', r'//TEMP'),
            
            # Common action words
            (r'/Load', r'//Load'),
            (r'/Save', r'//Save'),
            (r'/Get', r'//Get'),
            (r'/Set', r'//Set'),
            (r'/Create', r'//Create'),
            (r'/Delete', r'//Delete'),
            (r'/Update', r'//Update'),
            (r'/Insert', r'//Insert'),
            (r'/Remove', r'//Remove'),
            (r'/Clear', r'//Clear'),
            (r'/Reset', r'//Reset'),
            (r'/Initialize', r'//Initialize'),
            (r'/Setup', r'//Setup'),
            (r'/Cleanup', r'//Cleanup'),
            (r'/Process', r'//Process'),
            (r'/Handle', r'//Handle'),
            (r'/Check', r'//Check'),
            (r'/Validate', r'//Validate'),
            (r'/Verify', r'//Verify'),
            (r'/Calculate', r'//Calculate'),
            (r'/Build', r'//Build'),
            (r'/Parse', r'//Parse'),
            (r'/Format', r'//Format'),
            (r'/Convert', r'//Convert'),
            (r'/Transform', r'//Transform'),
            (r'/Filter', r'//Filter'),
            (r'/Sort', r'//Sort'),
            (r'/Search', r'//Search'),
            (r'/Find', r'//Find'),
            (r'/Match', r'//Match'),
            (r'/Compare', r'//Compare'),
            
            # Programming keywords
            (r'/if', r'//if'),
            (r'/for', r'//for'),
            (r'/while', r'//while'),
            (r'/switch', r'//switch'),
            (r'/case', r'//case'),
            (r'/return', r'//return'),
            (r'/break', r'//break'),
            (r'/continue', r'//continue'),
            (r'/function', r'//function'),
            (r'/class', r'//class'),
            (r'/interface', r'//interface'),
            (r'/type', r'//type'),
            (r'/var', r'//var'),
            (r'/let', r'//let'),
            (r'/const', r'//const'),
            (r'/import', r'//import'),
            (r'/export', r'//export'),
            (r'/this', r'//this'),
            
            # Common phrases
            (r'/Must be', r'//Must be'),
            (r'/Should be', r'//Should be'),
            (r'/Will be', r'//Will be'),
            (r'/Can be', r'//Can be'),
            (r'/May be', r'//May be'),
            (r'/Could be', r'//Could be'),
            (r'/Would be', r'//Would be'),
            (r'/Need to', r'//Need to'),
            (r'/Want to', r'//Want to'),
            (r'/Have to', r'//Have to'),
            (r'/Used to', r'//Used to'),
            (r'/Going to', r'//Going to'),
            (r'/Trying to', r'//Trying to'),
            (r'/Looking for', r'//Looking for'),
            (r'/Waiting for', r'//Waiting for'),
            (r'/Checking for', r'//Checking for'),
            
            # Time and sequence words
            (r'/First', r'//First'),
            (r'/Second', r'//Second'),
            (r'/Third', r'//Third'),
            (r'/Last', r'//Last'),
            (r'/Next', r'//Next'),
            (r'/Previous', r'//Previous'),
            (r'/Before', r'//Before'),
            (r'/After', r'//After'),
            (r'/During', r'//During'),
            (r'/While', r'//While'),
            (r'/When', r'//When'),
            (r'/Then', r'//Then'),
            (r'/Now', r'//Now'),
            (r'/Later', r'//Later'),
            (r'/Eventually', r'//Eventually'),
            (r'/Finally', r'//Finally'),
            
            # Descriptive words
            (r'/The', r'//The'),
            (r'/This', r'//This'),
            (r'/That', r'//That'),
            (r'/These', r'//These'),
            (r'/Those', r'//Those'),
            (r'/All', r'//All'),
            (r'/Some', r'//Some'),
            (r'/Any', r'//Any'),
            (r'/Each', r'//Each'),
            (r'/Every', r'//Every'),
            (r'/Both', r'//Both'),
            (r'/Either', r'//Either'),
            (r'/Neither', r'//Neither'),
            (r'/Other', r'//Other'),
            (r'/Another', r'//Another'),
        ]
        
        # Apply all patterns
        for old_pattern, new_pattern in comment_patterns:
            matches = re.findall(old_pattern, content, re.MULTILINE | re.IGNORECASE)
            if matches:
                content = re.sub(old_pattern, new_pattern, content, flags=re.MULTILINE | re.IGNORECASE)
                changes_made += len(matches)
        
        # Final catch-all pattern for any remaining single slash at line start
        final_pattern = re.compile(r'^(\s*)/(?![/*])', re.MULTILINE)
        final_matches = final_pattern.findall(content)
        if final_matches:
            content = final_pattern.sub(r'\1//', content)
            changes_made += len(final_matches)
        
        if changes_made > 0:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return changes_made, "success"
        else:
            return 0, "no changes needed"
            
    except Exception as e:
        return 0, f"Error: {str(e)}"

def main():
    print("🔧 FIXING ALL REMAINING COMMENT SYNTAX ERRORS")
    print("=" * 70)
    
    print("🔍 Identifying files with comment syntax errors...")
    files_with_errors = find_files_with_comment_errors()
    
    if not files_with_errors:
        print("✅ No files found with comment syntax errors!")
        return
    
    print(f"📋 Found {len(files_with_errors)} files with comment syntax errors")
    
    total_changes = 0
    successful_fixes = 0
    processed_count = 0
    
    for file_path in files_with_errors:
        if processed_count % 10 == 0:
            print(f"📊 Progress: {processed_count}/{len(files_with_errors)} files processed...")
        
        changes, status = fix_file_comments(file_path)
        processed_count += 1
        
        if "success" in status:
            total_changes += changes
            successful_fixes += 1
        elif changes == 0 and "no changes" in status:
            pass  # Silent for no changes needed
        else:
            print(f"  ❌ {file_path}: {status}")
    
    print(f"\n🎆 COMPREHENSIVE COMMENT FIX COMPLETE!")
    print(f"  📊 Files processed: {len(files_with_errors)}")
    print(f"  ✅ Successful fixes: {successful_fixes}")
    print(f"  🔧 Total changes made: {total_changes}")
    
    # Check final error count
    print(f"\n📊 Checking final TypeScript error count...")
    try:
        result = subprocess.run([
            'bash', '-c',
            'npx tsc --noEmit --skipLibCheck 2>&1 | grep -c "error TS"'
        ], capture_output=True, text=True, timeout=120)
        
        if result.stdout.strip():
            error_count = int(result.stdout.strip())
            print(f"📊 Final TypeScript error count: {error_count}")
            
            # Show breakdown by error type
            print(f"\n📋 Error breakdown by type:")
            result2 = subprocess.run([
                'bash', '-c',
                'npx tsc --noEmit --skipLibCheck 2>&1 | grep "error TS" | cut -d":" -f4 | cut -d" " -f2 | sort | uniq -c | sort -nr | head -5'
            ], capture_output=True, text=True, timeout=60)
            
            if result2.stdout.strip():
                for line in result2.stdout.strip().split('\n'):
                    print(f"  {line}")
        
    except Exception as e:
        print(f"❌ Could not count final errors: {e}")

if __name__ == "__main__":
    main()