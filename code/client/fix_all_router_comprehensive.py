#!/usr/bin/env python3

import os
import re
import subprocess

def fix_router_navigate_conservative(content):
    """Conservative fix for router.navigate extra parentheses"""
    patterns = [
        # Extra parenthesis at end of router.navigate
        (r'(router\.navigate\(\[[^\]]+\]\))\);', r'\1;'),
        # Double closing brackets in router.navigate  
        (r'(router\.navigate\(\[[^\]]+)\]\]\);', r'\1]);'),
    ]
    
    for pattern, replacement in patterns:
        content = re.sub(pattern, replacement, content)
    
    return content

def get_files_with_router_issues():
    """Get list of files with router.navigate extra parentheses"""
    try:
        result = subprocess.run(
            ['grep', '-r', '--include=*.ts', 'router\\.navigate.*]));', 'src/'],
            capture_output=True, text=True, cwd='/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client'
        )
        files = []
        for line in result.stdout.split('\n'):
            if line.strip() and ':' in line:
                file_path = line.split(':')[0]
                if file_path not in files:
                    files.append(file_path)
        return files
    except Exception as e:
        print(f"Error getting file list: {e}")
        return []

def process_file(file_path):
    """Process a single file conservatively"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        content = fix_router_navigate_conservative(content)
        
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return True
        return False
    except Exception as e:
        print(f"Error processing {file_path}: {e}")
        return False

def main():
    """Process all files with router.navigate issues"""
    os.chdir('/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client')
    files_to_fix = get_files_with_router_issues()
    
    print(f"Found {len(files_to_fix)} files to fix")
    
    fixed_count = 0
    for file_path in files_to_fix[:20]:  # Process first 20 to be conservative
        if process_file(file_path):
            fixed_count += 1
            if fixed_count % 5 == 0:
                print(f"Progress: {fixed_count} files fixed")
    
    print(f"Total files fixed: {fixed_count}")

if __name__ == "__main__":
    main()
