#!/usr/bin/env python3
"""
Fix files that have literal \n instead of actual newlines
"""

import os
import glob

def fix_literal_newlines():
    """Find and fix all .module.ts files with literal \\n issues"""
    
    # Find all module files
    module_files = glob.glob('/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src/sm_client/app/components/**/*.module.ts', recursive=True)
    
    fixed_count = 0
    
    for file_path in module_files:
        try:
            with open(file_path, 'r') as f:
                content = f.read()
            
            # Check if file has literal \\n strings
            if '\\n' in content:
                # Replace literal \\n with actual newlines
                new_content = content.replace('\\n', '\n')
                
                with open(file_path, 'w') as f:
                    f.write(new_content)
                
                print(f"✓ Fixed literal newlines in: {file_path}")
                fixed_count += 1
                
        except Exception as e:
            print(f"✗ Error processing {file_path}: {e}")
    
    return fixed_count

def main():
    print("Fixing literal \\n characters in module files...")
    
    fixed = fix_literal_newlines()
    
    print(f"\n✓ Fixed literal newlines in {fixed} files")

if __name__ == "__main__":
    main()