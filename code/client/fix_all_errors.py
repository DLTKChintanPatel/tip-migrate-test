#!/usr/bin/env python3
"""
Comprehensive fix for all TypeScript errors
Using proven safe patterns only
"""

import os
import re
import glob
import subprocess

def count_errors():
    """Get current error count"""
    result = subprocess.run(['npx', 'tsc', '--noEmit', '--skipLibCheck'], 
                           capture_output=True, text=True, cwd='.')
    # TypeScript outputs to stderr when there are errors
    if result.returncode != 0 and result.stderr:
        error_lines = [line for line in result.stderr.split('\n') if ': error ' in line]
        return len(error_lines)
    return 0

def fix_file_safely(file_path):
    """Apply only proven safe fixes to a file"""
    
    if not os.path.exists(file_path):
        return 0
        
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        fixes_applied = 0
        
        # Fix 1: Component decorator semicolons to commas (proven safe)
        original_decorators = content.count('selector:') + content.count('templateUrl:') + content.count('standalone: true;')
        content = re.sub(r'(selector\s*:\s*[\'"][^\'"]*[\'"])\s*;', r'\1,', content)
        content = re.sub(r'(templateUrl\s*:\s*[\'"][^\'"]*[\'"])\s*;', r'\1,', content)  
        content = re.sub(r'(standalone\s*:\s*true)\s*;', r'\1,', content)
        new_decorators = content.count('selector:') + content.count('templateUrl:') + content.count('standalone: true;')
        fixes_applied += original_decorators - new_decorators
        
        # Fix 2: CSS object properties ending with semicolon (proven safe)
        css_fixes = 0
        lines = content.split('\n')
        for i, line in enumerate(lines):
            if ("'max-height'" in line or "'width'" in line or "'height'" in line) and line.strip().endswith("';"):
                if i + 1 < len(lines) and (lines[i + 1].strip().startswith('}') or lines[i + 1].strip() == ''):
                    lines[i] = line.replace("';", "',")
                    css_fixes += 1
        if css_fixes > 0:
            content = '\n'.join(lines)
            fixes_applied += css_fixes
        
        # Fix 3: Object property semicolon to comma (very conservative)
        # Only fix "property": value; "nextProperty" patterns
        prop_semicolon_count = len(re.findall(r'("[^"]*")\s*:\s*([^;,}]+);\s*("[^"]*"\s*:)', content))
        content = re.sub(r'("[^"]*")\s*:\s*([^;,}]+);\s*("[^"]*"\s*:)', r'\1: \2, \3', content)
        fixes_applied += prop_semicolon_count
        
        # Fix 4: Array elements with semicolon (very conservative)
        array_semicolon_count = len(re.findall(r'("[^"]*")\s*;\s*\n\s*("[^"]*")', content))
        content = re.sub(r'("[^"]*")\s*;\s*\n\s*("[^"]*")', r'\1,\n    \2', content)
        fixes_applied += array_semicolon_count
        
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            
            if fixes_applied > 0:
                print(f"✅ Fixed {fixes_applied} syntax errors in {file_path}")
        
        return fixes_applied
        
    except Exception as e:
        print(f"❌ Error processing {file_path}: {e}")
        return 0

def main():
    """Fix all TypeScript files systematically"""
    
    print(f"Starting error count: {count_errors()}")
    
    # Get all TypeScript files sorted by error count
    high_error_files = [
        'src/sm_client/app/components/nonconformance/ncIdentification/ncIdentification.component.ts',
        'src/sm_client/app/components/correctiveAction/caIdentification/caIdentification.component.ts', 
        'src/sm_client/app/components/documentManagement/dmProcess/dmEvaluation/dmParentDocument/dmParentDocument.component.ts',
        'src/sm_client/app/components/nonconformance/nonconformance.component.ts',
        'src/sm_client/app/components/supplierMaster/smGeneral/smGeneral.component.ts',
        'src/sm_client/app/components/gtProcess/gtResults/gtProcessCaliResults/gtProcessCaliResults.component.ts',
        'src/sm_client/app/components/complaintHandling/chIdentification/chIdentification.component.ts',
        'src/sm_client/app/components/supplierMaster/smAddress/smAddress.component.ts',
        'src/sm_client/app/components/documentManagement/dmProcess/dmProcess.component.ts',
        'src/sm_client/app/components/traceableConfiguration/tcDetail/tcDetail.component.ts'
    ]
    
    total_fixes = 0
    
    # Fix high error files first
    for file_path in high_error_files:
        fixes = fix_file_safely(file_path)
        total_fixes += fixes
        
        # Check progress every few files
        if total_fixes > 0 and total_fixes % 100 == 0:
            current_errors = count_errors()
            print(f"Progress: {total_fixes} fixes applied, {current_errors} errors remaining")
    
    # Then fix all remaining TypeScript files
    print("\nProcessing remaining TypeScript files...")
    all_ts_files = list(glob.glob('src/sm_client/app/**/*.ts', recursive=True))
    
    for file_path in all_ts_files:
        if file_path not in high_error_files:  # Skip already processed
            fixes = fix_file_safely(file_path)
            total_fixes += fixes
            
            # Progress update every 50 fixes
            if total_fixes > 0 and total_fixes % 50 == 0:
                current_errors = count_errors()
                print(f"Progress: {total_fixes} total fixes, {current_errors} errors remaining")
    
    final_errors = count_errors()
    print(f"\n🎯 FINAL RESULT:")
    print(f"Total fixes applied: {total_fixes}")
    print(f"Final error count: {final_errors}")

if __name__ == "__main__":
    main()