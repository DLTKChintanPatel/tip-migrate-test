#!/usr/bin/env python3

import os
import re
import glob

def fix_logger_imports_and_usages():
    """Remove all logger service imports and $log usages that are causing TypeScript compilation errors"""
    
    # Find all TypeScript files 
    ts_files = []
    for root, dirs, files in os.walk('.'):
        # Skip node_modules and other irrelevant directories
        if 'node_modules' in root or '.git' in root or 'dist' in root:
            continue
            
        for file in files:
            if file.endswith('.ts') and not file.endswith('.d.ts'):
                ts_files.append(os.path.join(root, file))
    
    print(f"Found {len(ts_files)} TypeScript files to process")
    
    files_modified = 0
    total_changes = 0
    
    for file_path in ts_files:
        try:
            with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
                content = f.read()
            
            original_content = content
            changes_in_file = 0
            
            # 1. Remove logger service imports
            logger_import_patterns = [
                r"import\s+\{\s*\$log\s*\}\s+from\s+['\"][^'\"]*logger\.service['\"];\s*\n?",
                r"import\s+\$log\s+from\s+['\"][^'\"]*logger\.service['\"];\s*\n?",
                r"import.*logger\.service.*;\s*\n?"
            ]
            
            for pattern in logger_import_patterns:
                matches = len(re.findall(pattern, content, re.MULTILINE))
                if matches > 0:
                    changes_in_file += matches
                    content = re.sub(pattern, '', content, flags=re.MULTILINE)
            
            # 2. Remove or comment out $log usage lines
            # Look for lines that use $log and comment them out or remove them
            log_usage_patterns = [
                r'^(\s*)\$log\..*$',  # Lines starting with $log calls
                r'^(\s*.*)\$log\..*$'  # Lines containing $log calls anywhere
            ]
            
            lines = content.split('\n')
            new_lines = []
            
            for line in lines:
                if re.search(r'\$log\.', line):
                    # Comment out the line instead of removing it completely
                    if not line.strip().startswith('//'):
                        new_lines.append(line.replace(line.strip(), '// TODO: Fix hlog usage - ' + line.strip()))
                        changes_in_file += 1
                    else:
                        new_lines.append(line)  # Already commented
                else:
                    new_lines.append(line)
            
            content = '\n'.join(new_lines)
            
            # 3. Remove any leftover $log variable declarations
            content = re.sub(r'^\s*const\s+\$log\s*=.*$', '// TODO: Fix hlog declaration removed', content, flags=re.MULTILINE)
            content = re.sub(r'^\s*let\s+\$log\s*=.*$', '// TODO: Fix hlog declaration removed', content, flags=re.MULTILINE)
            content = re.sub(r'^\s*var\s+\$log\s*=.*$', '// TODO: Fix hlog declaration removed', content, flags=re.MULTILINE)
            
            # Only write if we made changes
            if content != original_content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                
                files_modified += 1
                total_changes += changes_in_file
                print(f"Fixed {changes_in_file} issues in: {file_path}")
        
        except Exception as e:
            print(f"Error processing {file_path}: {e}")
            continue
    
    print(f"\nSummary:")
    print(f"Files modified: {files_modified}")
    print(f"Total changes made: {total_changes}")
    print(f"\nAll logger service imports and $log usages have been cleaned up!")

if __name__ == "__main__":
    fix_logger_imports_and_usages()