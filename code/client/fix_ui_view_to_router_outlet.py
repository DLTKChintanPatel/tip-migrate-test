#!/usr/bin/env python3
"""
Replace all <ui-view></ui-view> with <router-outlet></router-outlet> in HTML files
"""

import os
import re
import glob

def replace_ui_view_in_file(file_path):
    """Replace ui-view with router-outlet in a single file"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Replace <ui-view></ui-view> with <router-outlet></router-outlet>
        content = content.replace('<ui-view></ui-view>', '<router-outlet></router-outlet>')
        
        # Also handle any potential spacing variations
        content = re.sub(r'<ui-view\s*></ui-view\s*>', '<router-outlet></router-outlet>', content)
        
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return True
        return False
        
    except Exception as e:
        print(f"Error processing {file_path}: {e}")
        return False

def main():
    # Find all HTML files in the src directory
    html_files = glob.glob('src/**/*.html', recursive=True)
    
    print(f"Found {len(html_files)} HTML files to check")
    
    modified_files = []
    ui_view_files = []
    
    for file_path in html_files:
        # Check if file contains ui-view
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
                if '<ui-view>' in content:
                    ui_view_files.append(file_path)
                    
                    # Perform replacement
                    if replace_ui_view_in_file(file_path):
                        modified_files.append(file_path)
                        
        except Exception as e:
            print(f"Error reading {file_path}: {e}")
    
    print(f"\n=== UI-VIEW TO ROUTER-OUTLET CONVERSION COMPLETE ===")
    print(f"Files with ui-view found: {len(ui_view_files)}")
    print(f"Files successfully modified: {len(modified_files)}")
    
    if modified_files:
        print(f"\nModified files:")
        for file_path in modified_files[:10]:  # Show first 10
            print(f"  - {file_path}")
        if len(modified_files) > 10:
            print(f"  ... and {len(modified_files) - 10} more files")
    
    # Verify the conversion worked
    remaining_ui_view = []
    for file_path in html_files:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
                if '<ui-view>' in content:
                    remaining_ui_view.append(file_path)
        except:
            pass
    
    print(f"\nVerification:")
    print(f"Files still containing ui-view: {len(remaining_ui_view)}")
    
    if remaining_ui_view:
        print("Files that still contain ui-view:")
        for file_path in remaining_ui_view[:5]:
            print(f"  - {file_path}")

if __name__ == "__main__":
    main()