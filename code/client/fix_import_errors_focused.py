#!/usr/bin/env python3
"""
Focus on fixing import-related TypeScript errors systematically
Based on user directive to fix imports first
"""

import subprocess
import re
import os
from collections import defaultdict

def analyze_typescript_errors():
    """Get current TypeScript errors and categorize them"""
    try:
        result = subprocess.run(
            ['npx', 'tsc', '--noEmit', '--skipLibCheck'], 
            cwd='/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client',
            capture_output=True, 
            text=True
        )
        
        error_output = result.stderr
        error_categories = defaultdict(list)
        import_errors = []
        
        # Parse errors and categorize them
        for line in error_output.split('\n'):
            if 'error TS' in line:
                # Extract error code
                match = re.search(r'error (TS\d+):', line)
                if match:
                    error_code = match.group(1)
                    
                    # Import-related error codes
                    if error_code in ['TS2307', 'TS2345', 'TS2339', 'TS2314', 'TS2304']:
                        import_errors.append(line)
                        
                    error_categories[error_code].append(line)
        
        return error_categories, import_errors
    
    except Exception as e:
        print(f"❌ Error analyzing TypeScript errors: {e}")
        return {}, []

def extract_missing_imports(import_errors):
    """Extract specific missing import information"""
    missing_imports = defaultdict(list)
    
    for error in import_errors:
        # TS2307: Cannot find module
        if 'TS2307' in error:
            match = re.search(r"Cannot find module '([^']+)'", error)
            if match:
                module_name = match.group(1)
                file_match = re.search(r'^([^(]+)', error)
                if file_match:
                    file_path = file_match.group(1).strip()
                    missing_imports['TS2307'].append({
                        'file': file_path,
                        'module': module_name,
                        'error': error
                    })
        
        # TS2304: Cannot find name
        elif 'TS2304' in error:
            match = re.search(r"Cannot find name '([^']+)'", error)
            if match:
                name = match.group(1)
                file_match = re.search(r'^([^(]+)', error)
                if file_match:
                    file_path = file_match.group(1).strip()
                    missing_imports['TS2304'].append({
                        'file': file_path,
                        'name': name,
                        'error': error
                    })
    
    return missing_imports

def fix_common_import_issues():
    """Fix common import patterns found in the codebase"""
    fixes_applied = 0
    
    # Common import fixes based on Angular 20 patterns
    common_fixes = [
        # DevExtreme imports
        {
            'pattern': r"import\s+.*\s+from\s+['\"]devextreme/ui/data_grid['\"];",
            'replacement': "import DataGrid from 'devextreme/ui/data_grid';",
            'description': "DevExtreme DataGrid import"
        },
        # Angular common imports
        {
            'pattern': r"import\s+\{\s*CommonModule\s*\}\s+from\s+['\"]@angular/common['\"];",
            'replacement': "import { CommonModule } from '@angular/common';",
            'description': "Angular CommonModule import"
        }
    ]
    
    # Find TypeScript files
    for root, dirs, files in os.walk('/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src'):
        for file in files:
            if file.endswith('.component.ts'):
                file_path = os.path.join(root, file)
                try:
                    with open(file_path, 'r', encoding='utf-8') as f:
                        content = f.read()
                    
                    original_content = content
                    
                    # Apply common fixes
                    for fix in common_fixes:
                        content = re.sub(fix['pattern'], fix['replacement'], content)
                    
                    # Write back if changed
                    if content != original_content:
                        with open(file_path, 'w', encoding='utf-8') as f:
                            f.write(content)
                        fixes_applied += 1
                
                except Exception as e:
                    continue
    
    return fixes_applied

def main():
    print("🔍 Analyzing TypeScript errors to focus on imports...")
    
    # Analyze current errors
    error_categories, import_errors = analyze_typescript_errors()
    
    print(f"\n📊 Error Categories Summary:")
    for error_code, errors in sorted(error_categories.items()):
        print(f"  {error_code}: {len(errors)} errors")
    
    print(f"\n🎯 Import-related errors found: {len(import_errors)}")
    
    if import_errors:
        print(f"\n🔍 Analyzing missing imports...")
        missing_imports = extract_missing_imports(import_errors)
        
        for error_type, issues in missing_imports.items():
            print(f"\n{error_type} issues: {len(issues)}")
            # Show top 5 examples
            for issue in issues[:5]:
                if error_type == 'TS2307':
                    print(f"  📁 {os.path.basename(issue['file'])}: Missing module '{issue['module']}'")
                elif error_type == 'TS2304':
                    print(f"  📁 {os.path.basename(issue['file'])}: Missing name '{issue['name']}'")
    
    # Apply common import fixes
    print(f"\n🔧 Applying common import fixes...")
    fixes_applied = fix_common_import_issues()
    print(f"✅ Applied fixes to {fixes_applied} files")
    
    # Check final error count
    final_result = subprocess.run(
        ['npx', 'tsc', '--noEmit', '--skipLibCheck'], 
        cwd='/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client',
        capture_output=True, 
        text=True
    )
    
    final_error_count = len([line for line in final_result.stderr.split('\n') if 'error TS' in line])
    print(f"\n🎯 Final error count: {final_error_count}")

if __name__ == "__main__":
    main()