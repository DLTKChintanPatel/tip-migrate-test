#!/usr/bin/env python3
"""
Cleanup script to fix issues introduced by previous fixes
"""

import os
import re
import subprocess
from pathlib import Path

def cleanup_router_navigate_issues(filepath):
    """Fix malformed router.navigate calls that were incorrectly processed"""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Fix: router.navigate([...]);])
        content = re.sub(r'(router\.navigate\([^)]*\));\]', r'\1]', content)
        
        # Fix: router.navigate([...;]);
        content = re.sub(r'(router\.navigate\([^;]*);(\])\);', r'\1\2);', content)
        
        # Fix: getRouteForState('...');])
        content = re.sub(r"(getRouteForState\('[^']*'\));(\])", r"\1\2", content)
        
        # Fix duplicate semicolons
        content = re.sub(r';;+', ';', content)
        
        # Fix malformed parameter syntax
        content = re.sub(r'(\{[^}]*\})\s*;,', r'\1,', content)
        content = re.sub(r',\s*;', ',', content)
        
        if content != original_content:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            return True
        return False
        
    except Exception as e:
        print(f"Error processing {filepath}: {e}")
        return False

def main():
    root_dir = Path("/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client")
    
    print("Cleaning up malformed syntax...")
    
    # Get initial error count
    result = subprocess.run(['npx', 'tsc', '--noEmit', '--project', 'tsconfig.json'], 
                          cwd=root_dir, capture_output=True, text=True)
    initial_errors = len([line for line in (result.stdout + result.stderr).split('\n') if 'error TS' in line])
    print(f"Initial error count: {initial_errors}")
    
    fixes_made = 0
    
    # Fix router.navigate issues
    for ts_file in root_dir.rglob("*.ts"):
        if ts_file.suffix == '.ts' and not ts_file.name.endswith('.d.ts'):
            if cleanup_router_navigate_issues(ts_file):
                fixes_made += 1
                print(f"Fixed cleanup issues in {ts_file.name}")
    
    # Check final error count
    result = subprocess.run(['npx', 'tsc', '--noEmit', '--project', 'tsconfig.json'], 
                          cwd=root_dir, capture_output=True, text=True)
    final_errors = len([line for line in (result.stdout + result.stderr).split('\n') if 'error TS' in line])
    
    print(f"Final error count: {final_errors}")
    print(f"Files modified: {fixes_made}")
    print(f"Error reduction: {initial_errors - final_errors}")

if __name__ == "__main__":
    main()