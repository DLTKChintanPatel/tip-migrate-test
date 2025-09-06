#!/usr/bin/env python3
"""
Surgical Fix for Massive Error Files
Focus on the highest error files first
"""

import os
import re
import glob

def fix_file_patterns(file_path):
    """Fix common error patterns in a specific file"""
    
    print(f"\nProcessing: {file_path}")
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        fixes_applied = 0
        
        # Fix 1: CSS object properties ending with semicolon
        pattern1 = re.sub(
            r"('[^']*')\s*:\s*('[^']*')\s*;(\s*\n)",
            r"\1: \2,\3",
            content
        )
        if pattern1 != content:
            fixes_applied += content.count(';') - pattern1.count(';')
            content = pattern1
        
        # Fix 2: Array elements with semicolon instead of comma
        pattern2 = re.sub(
            r'("[^"]*")\s*;(\s*\n\s*")',
            r'\1,\2',
            content
        )
        if pattern2 != content:
            fixes_applied += 1
            content = pattern2
        
        # Fix 3: Function calls with extra closing bracket
        pattern3 = re.sub(
            r'([a-zA-Z_$][a-zA-Z0-9_$]*\([^)]*\))\s*\)\s*;',
            r'\1;',
            content
        )
        if pattern3 != content:
            fixes_applied += 1
            content = pattern3
        
        # Fix 4: Router navigate with double object syntax
        pattern4 = re.sub(
            r'this\.router\.navigate\(\[([^\]]+)\],\s*\{\s*([^}]+)\}\s*,\s*\{\s*([^}]+)\}\s*\)',
            r'this.router.navigate([\1], { \2, \3 })',
            content
        )
        if pattern4 != content:
            fixes_applied += 1
            content = pattern4
        
        # Fix 5: Missing commas in object literals
        pattern5 = re.sub(
            r'(\w+\s*:\s*[^,\n}]+)\s*\n(\s*)(\w+\s*:\s*)',
            r'\1,\n\2\3',
            content
        )
        if pattern5 != content:
            fixes_applied += 1
            content = pattern5
        
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"  ✅ Applied {fixes_applied} fixes to {file_path}")
        else:
            print(f"  ⏭️  No fixes needed for {file_path}")
                
    except Exception as e:
        print(f"  ❌ Error processing {file_path}: {e}")

def main():
    # Target the next highest error files
    high_error_files = [
        'src/sm_client/app/components/nonconformance/nonconformanceCommon.controller.ts',
        'src/sm_client/app/components/complaintHandling/complaintHandling.component.ts',
        'src/sm_client/app/components/shopFloorExecution/sfeTestInspect/sfeTestInspectCreate/sfeTestInspectCreate.component.ts',
        'src/sm_client/app/components/complaintHandling/chProductComplaint/chProductComplaint.component.ts',
        'src/sm_client/app/components/nonconformance/ncIdentification/ncIdentification.component.ts',
        'src/sm_client/app/components/serializedTestInspection/TestInspect/testInspectCreate/testInspectCreate.component.ts',
        'src/sm_client/app/components/nonconformance/nonconformance.component.ts',
        'src/sm_client/app/components/nonconformance/ncClosure/ncClosure.component.ts'
    ]
    
    for file_path in high_error_files:
        if os.path.exists(file_path):
            fix_file_patterns(file_path)
        else:
            print(f"  ⚠️  File not found: {file_path}")

if __name__ == "__main__":
    main()