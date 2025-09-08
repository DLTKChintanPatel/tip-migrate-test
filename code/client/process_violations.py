#!/usr/bin/env python3

import re
import os
import subprocess

def convert_route_to_path(route):
    """Convert dot notation to slash notation with dashes"""
    # Remove 'app.' prefix
    path = route.replace('app.', '/app/')
    # Convert remaining dots to dashes
    path = path.replace('.', '-')
    return path

def process_file(file_path):
    """Process a single HTML file to fix NavigationService violations"""
    print(f"Processing: {file_path}")
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Find all NavigationService patterns
        pattern = r'\[routerLink\]="navigationService\.getRouteForState\(\'([^\']+)\'\)"'
        matches = re.findall(pattern, content)
        
        if not matches:
            return 0
        
        changes_made = 0
        for route in matches:
            new_route = convert_route_to_path(route)
            old_pattern = f'[routerLink]="navigationService.getRouteForState(\'{route}\')"'
            new_pattern = f'routerLink="{new_route}"'
            
            print(f"  Converting: {route} -> {new_route}")
            content = content.replace(old_pattern, new_pattern)
            changes_made += 1
        
        # Write back the file
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)
        
        return changes_made
    
    except Exception as e:
        print(f"Error processing {file_path}: {e}")
        return 0

def main():
    """Main function to process all files"""
    components_dir = "/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src/sm_client/app/components/"
    
    # Find all HTML files with violations
    cmd = ['rg', 'navigationService\\.getRouteForState', components_dir, '-l']
    result = subprocess.run(cmd, capture_output=True, text=True)
    
    if result.returncode != 0:
        print("No violations found or error occurred")
        return
    
    files = [f for f in result.stdout.strip().split('\n') if f.endswith('.html')]
    
    total_changes = 0
    for file_path in files:
        changes = process_file(file_path)
        total_changes += changes
    
    print(f"\nCompleted! Total changes made: {total_changes}")
    print(f"Processed {len(files)} files")

if __name__ == "__main__":
    main()