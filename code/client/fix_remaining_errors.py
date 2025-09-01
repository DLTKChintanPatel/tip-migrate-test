#!/usr/bin/env python3
"""
Fix remaining complex TypeScript errors
"""

import os
import re
import subprocess
from pathlib import Path

def fix_router_navigate_complex(filepath):
    """Fix complex router.navigate syntax errors"""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Pattern 1: router.navigate([...]), { queryParams: {}, {"reload": "..."} });
        pattern1 = r'(router\.navigate\([^)]*\))\),\s*\{\s*queryParams:\s*\{\}\s*,\s*\{"([^"]+)":\s*"([^"]+)"\}\s*\}\s*\)'
        content = re.sub(pattern1, r'\1, { queryParams: {}, \2: "\3" }', content)
        
        # Pattern 2: Multiple malformed object syntax in router.navigate
        pattern2 = r'(router\.navigate\([^)]*\))\),\s*\{\s*queryParams:\s*\{\}(?:\s*,\s*\{[^}]*\})+\s*\}\s*\)'
        matches = re.finditer(pattern2, content)
        for match in matches:
            # Extract and rebuild the parameters properly
            full_match = match.group(0)
            navigate_part = match.group(1)
            # Rebuild as proper syntax
            replacement = navigate_part + ', { queryParams: {} })'
            content = content.replace(full_match, replacement)
        
        # Ensure semicolons
        content = re.sub(r'(router\.navigate\([^)]*\))\s*(?!;)', r'\1;', content)
        
        if content != original_content:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            return True
        return False
        
    except Exception as e:
        print(f"Error processing {filepath}: {e}")
        return False

def fix_trailing_comma_issues(filepath):
    """Fix trailing comma and syntax issues"""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            lines = f.readlines()
        
        modified = False
        i = 0
        while i < len(lines):
            line = lines[i]
            
            # Fix: word,
            # Next line: something else that should not have comma before it
            if (i < len(lines) - 1 and 
                line.strip().endswith(',') and 
                lines[i+1].strip() and 
                (lines[i+1].strip().startswith('}') or 
                 lines[i+1].strip().startswith(']') or
                 lines[i+1].strip().startswith(');'))):
                lines[i] = line.rstrip().rstrip(',') + '\n'
                modified = True
                
            # Fix missing semicolons after router.navigate
            if 'router.navigate' in line and not line.rstrip().endswith(';'):
                if ')' in line and not line.rstrip().endswith(');'):
                    lines[i] = line.rstrip() + ';\n'
                    modified = True
            
            i += 1
        
        if modified:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.writelines(lines)
            return True
        return False
        
    except Exception as e:
        print(f"Error processing {filepath}: {e}")
        return False

def main():
    root_dir = Path("/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client")
    
    print("Fixing remaining complex syntax errors...")
    
    # Get initial error count
    result = subprocess.run(['npx', 'tsc', '--noEmit', '--project', 'tsconfig.json'], 
                          cwd=root_dir, capture_output=True, text=True)
    initial_errors = len([line for line in (result.stdout + result.stderr).split('\n') if 'error TS' in line])
    print(f"Initial error count: {initial_errors}")
    
    fixes_made = 0
    
    # Fix router.navigate issues
    for ts_file in root_dir.rglob("*.component.ts"):
        if fix_router_navigate_complex(ts_file):
            fixes_made += 1
            print(f"Fixed router issues in {ts_file.name}")
    
    # Fix trailing comma issues
    for ts_file in root_dir.rglob("*.ts"):
        if ts_file.suffix == '.ts' and not ts_file.name.endswith('.d.ts'):
            if fix_trailing_comma_issues(ts_file):
                fixes_made += 1
                print(f"Fixed syntax issues in {ts_file.name}")
    
    # Check final error count
    result = subprocess.run(['npx', 'tsc', '--noEmit', '--project', 'tsconfig.json'], 
                          cwd=root_dir, capture_output=True, text=True)
    final_errors = len([line for line in (result.stdout + result.stderr).split('\n') if 'error TS' in line])
    
    print(f"Final error count: {final_errors}")
    print(f"Files modified: {fixes_made}")
    print(f"Error reduction: {initial_errors - final_errors}")

if __name__ == "__main__":
    main()