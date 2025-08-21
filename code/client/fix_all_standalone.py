#!/usr/bin/env python3
"""
Mass fix: Add standalone: false to ALL Angular components and directives
Angular 20 made them standalone by default, we need to opt out
"""

import os
import re
import glob

def fix_standalone_in_file(file_path):
    """Add standalone: false to @Component and @Directive decorators"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Pattern for @Component({ ... }) that doesn't already have standalone
        component_pattern = r'(@Component\s*\(\s*\{[^}]*?)(\s*\}\s*\))'
        def fix_component(match):
            decorator_content = match.group(1)
            closing = match.group(2)
            
            # Skip if already has standalone
            if 'standalone' in decorator_content:
                return match.group(0)
            
            # Add standalone: false before the closing brace
            return decorator_content + ',\n    standalone: false' + closing
        
        content = re.sub(component_pattern, fix_component, content, flags=re.DOTALL)
        
        # Pattern for @Directive({ ... }) that doesn't already have standalone
        directive_pattern = r'(@Directive\s*\(\s*\{[^}]*?)(\s*\}\s*\))'
        def fix_directive(match):
            decorator_content = match.group(1)
            closing = match.group(2)
            
            # Skip if already has standalone
            if 'standalone' in decorator_content:
                return match.group(0)
            
            # Add standalone: false before the closing brace
            return decorator_content + ',\n    standalone: false' + closing
        
        content = re.sub(directive_pattern, fix_directive, content, flags=re.DOTALL)
        
        # Only write if changed
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return True
        return False
        
    except Exception as e:
        print(f"Error processing {file_path}: {e}")
        return False

def main():
    """Fix all TypeScript files in src/"""
    
    # Find all .ts files except .d.ts files
    ts_files = glob.glob("src/**/*.component.ts", recursive=True)
    ts_files.extend(glob.glob("src/**/*.directive.ts", recursive=True))
    
    # Also check all .ts files that might contain components/directives
    all_ts_files = glob.glob("src/**/*.ts", recursive=True)
    ts_files.extend([f for f in all_ts_files if '@Component(' in open(f).read() or '@Directive(' in open(f).read()])
    
    # Remove duplicates
    ts_files = list(set(ts_files))
    
    print(f"Found {len(ts_files)} TypeScript files to check")
    
    fixed_count = 0
    
    for file_path in ts_files:
        if fix_standalone_in_file(file_path):
            fixed_count += 1
            print(f"Fixed: {file_path}")
    
    print(f"\n✅ COMPLETE: Fixed {fixed_count} files with standalone: false")
    print("All Angular components and directives now compatible with NgModule declarations")

if __name__ == "__main__":
    main()