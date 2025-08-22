#!/usr/bin/env python3
"""
PRECISION FIX: Address remaining Angular 18 syntax corruption that our first script missed
"""

import os
import re
import glob

def fix_remaining_corruption():
    """Fix the remaining corruption patterns we missed"""
    
    # Find all TypeScript files in the client directory
    ts_files = glob.glob('/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src/**/*.ts', recursive=True)
    
    total_fixes = 0
    files_processed = 0
    
    # Define the remaining corruption patterns and their precise fixes
    remaining_patterns = [
        # Fix class name corruption (lowercase that should be uppercase)
        (r'\bfindFormGridUtils\b', 'FindFormGridUtils'),
        (r'\bfindFormGridInfo\b', 'FindFormGridInfo'),  
        (r'\bfindFormGridComponent\b', 'FindFormGridComponent'),
        
        # Fix method name corruption
        (r'getDefaultfindFormGridConfig', 'getDefaultFindFormGridConfig'),
        (r'mfgPlanfindForm', 'mfgPlanFindForm'),
        
        # Fix container name corruption
        (r'operationfindFormGridContainer', 'operationFindFormGridContainer'),
        (r'contractfindFormGridContainer', 'contractFindFormGridContainer'),
        
        # Fix remaining single slash comments to double slash
        (r'^(\s*)/ ', r'\1// '),  # Start of line single slash with space
        (r'^(\s*)/([A-Za-z])', r'\1//\2'),  # Start of line single slash with letter
        (r'(\w)/ ([A-Za-z])', r'\1// \2'),  # Word followed by single slash space letter
        
        # Fix specific comment patterns we see in the files
        (r'/ Missing CommonModule export', '// Missing CommonModule export'),
        (r'/ Initialize with empty', '// Initialize with empty'),
        (r'/ Add query method', '// Add query method'),
        (r'/ Add grid columns', '// Add grid columns'),
        (r'/ TWJ-\d+', r'// TWJ-\1'),  # Fix TWJ comments
        (r'/ TODO:', '// TODO:'),
        (r'/ this\.', '// this.'),
        (r'/       /', '//       //'),  # Fix broken comment on line 191
    ]
    
    for file_path in ts_files:
        if not os.path.exists(file_path):
            continue
            
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            file_fixes = 0
            
            # Apply each corruption fix pattern
            for pattern, replacement in remaining_patterns:
                if pattern.startswith('^'):
                    # Line-by-line patterns
                    lines = content.split('\n')
                    for i, line in enumerate(lines):
                        new_line = re.sub(pattern, replacement, line)
                        if new_line != line:
                            lines[i] = new_line
                            file_fixes += 1
                    content = '\n'.join(lines)
                else:
                    # Global patterns
                    matches = len(re.findall(pattern, content))
                    if matches > 0:
                        content = re.sub(pattern, replacement, content)
                        file_fixes += matches
            
            # Write back if changes were made
            if content != original_content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                
                files_processed += 1
                total_fixes += file_fixes
                if file_fixes > 0:
                    print(f"✅ Fixed {file_fixes} remaining corruption issues in {os.path.basename(file_path)}")
            
        except Exception as e:
            print(f"❌ Error processing {file_path}: {e}")
    
    print(f"\n🎆 REMAINING CORRUPTION FIX COMPLETE!")
    print(f"📊 Files processed: {files_processed}")
    print(f"🔧 Total remaining corruptions fixed: {total_fixes}")
    print(f"💪 Class names, method names, and comment syntax restored")
    
    return files_processed, total_fixes

if __name__ == "__main__":
    fix_remaining_corruption()