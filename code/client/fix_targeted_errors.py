#!/usr/bin/env python3
"""
Targeted TypeScript Error Fixer
Fixes specific patterns without causing loops
"""

import os
import re
import subprocess
from pathlib import Path

class TargetedFixer:
    def __init__(self, root_dir):
        self.root_dir = Path(root_dir)
        self.fixes_made = 0
        
    def fix_module_comma_pattern(self):
        """Fix the specific comma pattern in module files"""
        print("Fixing RouterModule.forChild comma pattern...")
        
        for module_file in self.root_dir.rglob("*.module.ts"):
            try:
                with open(module_file, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                # Pattern: RouterModule.forChild([])  // comment,
                # Followed by ComponentName (without comma)
                pattern = r'(RouterModule\.forChild\(\[\]\)\s*//[^,\n]*),(\s*\n\s*\w+Component)'
                if re.search(pattern, content):
                    new_content = re.sub(pattern, r'\1\2,', content)
                    if new_content != content:
                        with open(module_file, 'w', encoding='utf-8') as f:
                            f.write(new_content)
                        self.fixes_made += 1
                        print(f"Fixed comma pattern in {module_file.name}")
                        
            except Exception as e:
                print(f"Error processing {module_file}: {e}")
    
    def fix_router_navigate_pattern(self):
        """Fix malformed router.navigate calls"""
        print("Fixing router.navigate patterns...")
        
        for ts_file in self.root_dir.rglob("*.ts"):
            try:
                with open(ts_file, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                # Pattern: router.navigate([...]), { queryParams: {}, {...} });
                pattern = r'(router\.navigate\([^)]*\))\),\s*(\{[^}]*\}(?:,\s*\{[^}]*\})*)\s*\}\s*\)'
                if re.search(pattern, content):
                    new_content = re.sub(pattern, r'\1, \2)', content)
                    # Ensure semicolon
                    new_content = re.sub(r'(\))\s*$', r'\1;', new_content, flags=re.MULTILINE)
                    
                    if new_content != content:
                        with open(ts_file, 'w', encoding='utf-8') as f:
                            f.write(new_content)
                        self.fixes_made += 1
                        print(f"Fixed router pattern in {ts_file.name}")
                        
            except Exception as e:
                print(f"Error processing {ts_file}: {e}")
    
    def fix_trailing_commas(self):
        """Fix trailing comma issues"""
        print("Fixing trailing comma patterns...")
        
        for ts_file in self.root_dir.rglob("*.ts"):
            try:
                with open(ts_file, 'r', encoding='utf-8') as f:
                    lines = f.readlines()
                
                modified = False
                for i, line in enumerate(lines):
                    # Pattern: function() {,
                    if re.search(r'\)\s*\{\s*,', line):
                        lines[i] = re.sub(r'(\)\s*\{\s*),', r'\1', line)
                        modified = True
                    
                    # Pattern: word,
                    # Next line: }
                    if i < len(lines) - 1:
                        if ',' in line and lines[i+1].strip() == '}':
                            # Remove trailing comma before closing brace
                            lines[i] = re.sub(r',(\s*)\n$', r'\1\n', line)
                            modified = True
                
                if modified:
                    with open(ts_file, 'w', encoding='utf-8') as f:
                        f.writelines(lines)
                    self.fixes_made += 1
                    print(f"Fixed trailing commas in {ts_file.name}")
                    
            except Exception as e:
                print(f"Error processing {ts_file}: {e}")
    
    def run_tsc_check(self):
        """Quick TypeScript check"""
        try:
            result = subprocess.run(['npx', 'tsc', '--noEmit', '--project', 'tsconfig.json'], 
                                  cwd=self.root_dir, capture_output=True, text=True)
            output = result.stdout + result.stderr
            if output:
                error_lines = [line for line in output.split('\n') if 'error TS' in line]
                return len(error_lines)
            return 0
        except Exception as e:
            print(f"Error running tsc: {e}")
            return -1

def main():
    root_dir = "/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client"
    fixer = TargetedFixer(root_dir)
    
    print("Starting targeted TypeScript error fixes...")
    
    # Get initial error count
    initial_errors = fixer.run_tsc_check()
    print(f"Initial error count: {initial_errors}")
    
    # Apply targeted fixes
    fixer.fix_module_comma_pattern()
    fixer.fix_router_navigate_pattern() 
    fixer.fix_trailing_commas()
    
    # Check final error count
    final_errors = fixer.run_tsc_check()
    print(f"Final error count: {final_errors}")
    print(f"Total fixes applied: {fixer.fixes_made}")
    print(f"Error reduction: {initial_errors - final_errors}")

if __name__ == "__main__":
    main()