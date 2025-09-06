#!/usr/bin/env python3
"""
Surgical fix for object property semicolons
Very specific pattern: "prop": value; "nextProp" -> "prop": value, "nextProp"
"""

import os
import re
import glob

def fix_object_property_semicolons():
    """Fix object properties with semicolon instead of comma"""
    
    total_fixes = 0
    files_processed = 0
    
    # Process all TypeScript files
    for file_path in glob.glob('src/sm_client/app/**/*.ts', recursive=True):
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            
            # Pattern 1: "property": value; "nextProperty" -> "property": value, "nextProperty"  
            content = re.sub(
                r'("[^"]*")\s*:\s*([^;]+);\s*("[^"]*"\s*:)',
                r'\1: \2, \3',
                content
            )
            
            # Pattern 2: 'property': value; 'nextProperty' -> 'property': value, 'nextProperty'
            content = re.sub(
                r"('[^']*')\s*:\s*([^;]+);\s*('[^']*'\s*:)",
                r"\1: \2, \3",
                content
            )
            
            # Pattern 3: property: value; property2 -> property: value, property2 (no quotes)
            content = re.sub(
                r'(\w+)\s*:\s*([^;]+);\s*(\w+\s*:)',
                r'\1: \2, \3',
                content
            )
            
            if content != original_content:
                # Count the fixes made
                fixes_in_file = original_content.count('; "') + original_content.count("; '") - content.count('; "') - content.count("; '")
                total_fixes += fixes_in_file
                files_processed += 1
                
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                
                if fixes_in_file > 0:
                    print(f"✅ Fixed {fixes_in_file} object property semicolons in {file_path}")
                
        except Exception as e:
            print(f"❌ Error processing {file_path}: {e}")
    
    print(f"\nTotal: Fixed {total_fixes} object property semicolons in {files_processed} files")

if __name__ == "__main__":
    fix_object_property_semicolons()