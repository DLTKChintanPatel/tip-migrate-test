#!/usr/bin/env python3

import os
import re

def fix_router_navigate_syntax(content):
    """Fix router.navigate double object bracket syntax"""
    # Pattern to match router.navigate with double object brackets
    pattern = r'router\.navigate\(\[([^\]]+)\],\s*\{\s*queryParams:\s*([^}]+)\},\s*\{\s*["\']([^"\']+)["\']\s*:\s*["\']([^"\']+)["\']\s*\}\s*\)'
    
    def replacement(match):
        route = match.group(1)
        query_params = match.group(2)
        # Convert the second object to a proper router option
        return f'router.navigate([{route}], {{ queryParams: {query_params}, skipLocationChange: false }}'
    
    return re.sub(pattern, replacement, content)

def process_file(file_path):
    """Process a single file"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        content = fix_router_navigate_syntax(content)
        
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"Fixed: {file_path}")
            return True
        return False
    except Exception as e:
        print(f"Error processing {file_path}: {e}")
        return False

def main():
    """Main function to process all TypeScript files"""
    fixed_count = 0
    src_dir = "/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src"
    
    for root, dirs, files in os.walk(src_dir):
        for file in files:
            if file.endswith('.ts'):
                file_path = os.path.join(root, file)
                if process_file(file_path):
                    fixed_count += 1
    
    print(f"Total files fixed: {fixed_count}")

if __name__ == "__main__":
    main()
