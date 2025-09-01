#!/usr/bin/env python3
"""
Systematic TypeScript Error Fixer
Fixes common TS compilation errors in Angular codebase
"""

import os
import re
import subprocess
import sys
from pathlib import Path
from collections import defaultdict

class TypeScriptErrorFixer:
    def __init__(self, root_dir):
        self.root_dir = Path(root_dir)
        self.stats = defaultdict(int)
        
    def run_tsc_and_get_errors(self):
        """Run TypeScript compilation and return error list"""
        try:
            result = subprocess.run(['npx', 'tsc', '--noEmit', '--project', 'tsconfig.json'], 
                                  cwd=self.root_dir, capture_output=True, text=True)
            # TypeScript errors can come through stdout or stderr depending on setup
            output = result.stdout + result.stderr
            if output:
                error_lines = output.strip().split('\n')
                return [line for line in error_lines if line.strip() and 'error TS' in line]
            return []
        except Exception as e:
            print(f"Error running tsc: {e}")
            return []
    
    def parse_error_line(self, error_line):
        """Parse a TypeScript error line into components"""
        match = re.match(r'^(.+?)\((\d+),(\d+)\): error (TS\d+): (.+)$', error_line)
        if match:
            return {
                'file': match.group(1),
                'line': int(match.group(2)),
                'column': int(match.group(3)),
                'code': match.group(4),
                'message': match.group(5)
            }
        return None
    
    def read_file_lines(self, filepath):
        """Read file and return lines"""
        try:
            with open(filepath, 'r', encoding='utf-8') as f:
                return f.readlines()
        except Exception as e:
            print(f"Error reading {filepath}: {e}")
            return []
    
    def write_file_lines(self, filepath, lines):
        """Write lines back to file"""
        try:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.writelines(lines)
            return True
        except Exception as e:
            print(f"Error writing {filepath}: {e}")
            return False
    
    def fix_missing_comma_in_module(self, lines, line_num, column):
        """Fix missing comma in module imports/declarations array"""
        if line_num > len(lines):
            return False
            
        line = lines[line_num - 1]  # Convert to 0-based indexing
        
        # Pattern 1: Missing comma after array element
        # RouterModule.forChild([])  // Modal component - no routing needed,
        # Component
        if re.search(r'\]\s*//.*,\s*$', line) and line_num < len(lines):
            next_line = lines[line_num].strip()
            if next_line and not next_line.startswith(']') and not next_line.startswith('//'):
                # Add comma at end of current line before the comment
                fixed_line = re.sub(r'(\]\s*//.*),\s*$', r'\1', line)
                fixed_line = re.sub(r'(\]\s*//.*)', r'\1,', fixed_line)
                lines[line_num - 1] = fixed_line
                return True
        
        # Pattern 2: Missing comma at end of line in array
        stripped = line.rstrip()
        if stripped and not stripped.endswith(',') and not stripped.endswith(']'):
            if line_num < len(lines):
                next_line = lines[line_num].strip()
                if next_line and not next_line.startswith(']') and not next_line.startswith('//'):
                    lines[line_num - 1] = line.rstrip() + ',\n'
                    return True
        
        return False
    
    def fix_missing_semicolon(self, lines, line_num, column):
        """Fix missing semicolon"""
        if line_num > len(lines):
            return False
            
        line = lines[line_num - 1]
        
        # Pattern 1: Router navigate with extra parentheses
        router_pattern = r'(this\.router\.navigate\([^)]*\))\),\s*({[^}]*})\s*\}\s*\)\s*;'
        if re.search(router_pattern, line):
            fixed_line = re.sub(router_pattern, r'\1, \2);', line)
            lines[line_num - 1] = fixed_line
            return True
            
        # Pattern 2: Missing semicolon at end of statement
        stripped = line.rstrip()
        if stripped and not stripped.endswith(';') and not stripped.endswith('{') and not stripped.endswith('}'):
            # Check if it's a statement that should end with semicolon
            if any(pattern in stripped for pattern in ['this.', 'return ', 'let ', 'const ', 'var ', '=']):
                lines[line_num - 1] = line.rstrip() + ';\n'
                return True
        
        return False
    
    def fix_malformed_router_navigate(self, lines, line_num, column):
        """Fix malformed router.navigate calls with extra parentheses"""
        if line_num > len(lines):
            return False
            
        line = lines[line_num - 1]
        
        # Pattern: this.router.navigate([...]), { queryParams: {}, {...} });
        # Should be: this.router.navigate([...], { queryParams: {}, {...} });
        pattern = r'(this\.router\.navigate\([^)]*\))\),\s*({[^}]*}(?:,\s*{[^}]*})*)\s*\}\s*\)'
        if re.search(pattern, line):
            fixed_line = re.sub(pattern, r'\1, \2)', line)
            # Ensure it ends with semicolon
            if not fixed_line.rstrip().endswith(';'):
                fixed_line = fixed_line.rstrip() + ';\n'
            lines[line_num - 1] = fixed_line
            return True
        
        return False
    
    def fix_malformed_import(self, lines, line_num, column):
        """Fix malformed import statements like m., )"""
        if line_num > len(lines):
            return False
            
        line = lines[line_num - 1]
        
        # Pattern: loadComponent: () => import('./file').then(m => m., )
        if 'm.,' in line or 'm. )' in line:
            # Extract component name from filename
            import_match = re.search(r"import\(['\"]\.\/([^'\"]*)\.[^'\"]*['\"]", line)
            if import_match:
                filename = import_match.group(1)
                # Convert filename to likely component name (camelCase to PascalCase)
                component_name = ''.join(word.capitalize() for word in filename.split('-'))
                if not component_name.endswith('Component'):
                    component_name += 'Component'
                
                # Fix the malformed import
                fixed_line = re.sub(r'm\.,?\s*\)', f'm.{component_name})', line)
                lines[line_num - 1] = fixed_line
                return True
        
        return False

    def fix_file(self, filepath, errors_for_file):
        """Fix all errors in a single file"""
        lines = self.read_file_lines(filepath)
        if not lines:
            return 0
            
        fixes_made = 0
        # Sort errors by line number in descending order to avoid offset issues
        errors_for_file.sort(key=lambda x: x['line'], reverse=True)
        
        for error in errors_for_file:
            if error['code'] == 'TS1003':  # Identifier expected
                if self.fix_malformed_import(lines, error['line'], error['column']):
                    fixes_made += 1
                    self.stats['import_fixes'] += 1
            elif error['code'] == 'TS1005':
                if "',' expected" in error['message']:
                    if self.fix_missing_comma_in_module(lines, error['line'], error['column']):
                        fixes_made += 1
                        self.stats['comma_fixes'] += 1
                elif "';' expected" in error['message']:
                    if self.fix_missing_semicolon(lines, error['line'], error['column']):
                        fixes_made += 1
                        self.stats['semicolon_fixes'] += 1
                    elif self.fix_malformed_router_navigate(lines, error['line'], error['column']):
                        fixes_made += 1
                        self.stats['router_fixes'] += 1
        
        if fixes_made > 0:
            self.write_file_lines(filepath, lines)
            self.stats['files_modified'] += 1
            
        return fixes_made
    
    def process_batch(self, batch_size=5000):
        """Process a batch of errors"""
        print("Getting current TypeScript errors...")
        errors = self.run_tsc_and_get_errors()
        
        if not errors:
            print("No TypeScript errors found!")
            return 0
            
        print(f"Found {len(errors)} error lines")
        
        # Group errors by file
        errors_by_file = defaultdict(list)
        processed_count = 0
        
        for error_line in errors:
            if processed_count >= batch_size:
                break
                
            error = self.parse_error_line(error_line)
            if error and error['code'] in ['TS1005', 'TS1003', 'TS1128', 'TS1068', 'TS1136']:  # Focus on syntax errors first
                # Convert relative path to absolute
                abs_path = self.root_dir / error['file']
                if abs_path.exists():
                    errors_by_file[str(abs_path)].append(error)
                    processed_count += 1
        
        # Fix files
        total_fixes = 0
        for filepath, file_errors in errors_by_file.items():
            fixes = self.fix_file(filepath, file_errors)
            total_fixes += fixes
            if fixes > 0:
                print(f"Fixed {fixes} errors in {Path(filepath).name}")
        
        return total_fixes

def main():
    root_dir = "/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client"
    fixer = TypeScriptErrorFixer(root_dir)
    
    print("Starting systematic TypeScript error fixing...")
    
    # Get initial error count
    initial_errors = fixer.run_tsc_and_get_errors()
    print(f"Initial error count: {len(initial_errors)}")
    
    batch_num = 1
    while True:
        print(f"\n=== BATCH {batch_num} ===")
        fixes_made = fixer.process_batch(5000)
        
        if fixes_made == 0:
            print("No more fixes possible with current patterns")
            break
            
        print(f"Batch {batch_num} complete: {fixes_made} fixes made")
        
        # Check new error count
        current_errors = fixer.run_tsc_and_get_errors()
        print(f"Current error count: {len(current_errors)}")
        
        if len(current_errors) == 0:
            print("🎉 All TypeScript errors fixed!")
            break
            
        batch_num += 1
        
        if batch_num > 20:  # Safety limit
            print("Reached batch limit")
            break
    
    # Print final stats
    print(f"\n=== FINAL RESULTS ===")
    print(f"Files modified: {fixer.stats['files_modified']}")
    print(f"Comma fixes: {fixer.stats['comma_fixes']}")
    print(f"Semicolon fixes: {fixer.stats['semicolon_fixes']}")
    print(f"Router fixes: {fixer.stats['router_fixes']}")
    print(f"Import fixes: {fixer.stats['import_fixes']}")
    
    final_errors = fixer.run_tsc_and_get_errors()
    print(f"Final error count: {len(final_errors)}")

if __name__ == "__main__":
    main()