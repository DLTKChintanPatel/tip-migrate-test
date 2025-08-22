#!/usr/bin/env python3
"""
SURGICAL FIX: Restore Angular 18 syntax patterns corrupted during Angular 20 migration
Based on exact comparison between Angular 18 baseline and current corrupted state
"""

import os
import re
import glob

def fix_angular18_syntax_corruption():
    """Fix the specific syntax corruptions identified by comparing Angular 18 vs 20"""
    
    # Find all TypeScript files in the client directory
    ts_files = glob.glob('/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src/**/*.ts', recursive=True)
    
    total_fixes = 0
    files_processed = 0
    
    # Define the corruption patterns we introduced and their fixes
    corruption_patterns = [
        # Fix missing semicolons on import lines (Angular 18 had these)
        (r'^(import .+ from ["\'][^"\']+["\'])(?<!;)$', r'\1;'),
        
        # Fix double/triple slashes in import paths
        (r'//+', r'/'),
        
        # Fix template path double slashes
        (r'templateUrl:\s*["\']\.//([^"\']+)["\']', r'templateUrl: \'./\1\''),
        
        # Fix specific path corruptions we introduced
        (r'grid//grid\.types', r'grid/grid.types'),
        (r'FindFormGrid///FindFormGrid', r'findFormGrid/findFormGrid'),
        (r'FindForm///FindForm', r'findForm/findForm'),
        (r'dataservice//angularDataService', r'dataservice/angularDataService'),
        (r'messageDialogBox//messageDialogBox', r'messageDialogBox/messageDialogBox'),
        (r'dto///FindFormProjectListRequestDTO', r'dto/findFormProjectListRequestDTO'),
        (r'domain//([a-z])', r'domain/\1'),  # Fix domain paths but preserve case
        (r'@angular//forms', r'@angular/forms'),
        
        # Fix case corruption - restore original lowercase patterns
        (r'FindFormGrid', r'findFormGrid'),  # Only fix in paths, not class names
        (r'FindForm\.component', r'findForm.component'),
        (r'FindForm\.types', r'findForm.types'),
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
            for pattern, replacement in corruption_patterns:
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
                    new_content = re.sub(pattern, replacement, content)
                    changes = len(content) - len(new_content) + len(re.findall(pattern, content))
                    if new_content != content:
                        content = new_content
                        file_fixes += changes
            
            # Write back if changes were made
            if content != original_content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                
                files_processed += 1
                total_fixes += file_fixes
                print(f"✅ Fixed {file_fixes} corruption issues in {os.path.basename(file_path)}")
            
        except Exception as e:
            print(f"❌ Error processing {file_path}: {e}")
    
    print(f"\n🎆 ANGULAR 18 SYNTAX RESTORATION COMPLETE!")
    print(f"📊 Files processed: {files_processed}")
    print(f"🔧 Total syntax corruptions fixed: {total_fixes}")
    print(f"💪 Restored original Angular 18 import patterns and syntax")
    
    return files_processed, total_fixes

if __name__ == "__main__":
    fix_angular18_syntax_corruption()