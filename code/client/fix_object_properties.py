#!/usr/bin/env python3
"""
Fix object property semicolons to commas
Pattern: "property": value; "nextProperty" -> "property": value, "nextProperty"
"""

import os
import re
import glob

def fix_object_property_semicolons():
    """Fix object properties with semicolon instead of comma"""
    
    total_fixes = 0
    files_fixed = 0
    
    for file_path in glob.glob('src/sm_client/app/**/*.ts', recursive=True):
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            
            # Very conservative pattern: "property": value; "nextProperty"
            # Only fix when we have a clear property-value-semicolon-property pattern
            before_fixes = len(re.findall(r'("[^"]*")\s*:\s*([^;,}]+);\s*("[^"]*"\s*:)', content))
            content = re.sub(
                r'("[^"]*")\s*:\s*([^;,}]+);\s*("[^"]*"\s*:)',
                r'\1: \2, \3',
                content
            )
            
            # Also fix single quotes
            before_fixes += len(re.findall(r"('[^']*')\s*:\s*([^;,}]+);\s*('[^']*'\s*:)", content))
            content = re.sub(
                r"('[^']*')\s*:\s*([^;,}]+);\s*('[^']*'\s*:)",
                r'\1: \2, \3',
                content
            )
            
            if content != original_content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                
                total_fixes += before_fixes
                files_fixed += 1
                print(f"✅ Fixed {before_fixes} object property semicolons in {file_path}")
                
        except Exception as e:
            print(f"❌ Error processing {file_path}: {e}")
    
    print(f"\nTotal: Fixed {total_fixes} object property semicolons in {files_fixed} files")

if __name__ == "__main__":
    fix_object_property_semicolons()