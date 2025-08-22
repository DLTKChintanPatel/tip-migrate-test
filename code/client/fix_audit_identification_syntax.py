#!/usr/bin/env python3
"""
Fix syntax errors in auditIdentification.component.ts
Removes semicolons after commas in the problematic section
"""

import os
import re

def fix_audit_identification():
    file_path = "/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src/sm_client/app/components/auditProcess/auditIdentification/auditIdentification.component.ts"
    
    if not os.path.exists(file_path):
        print(f"File not found: {file_path}")
        return 0
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        changes_made = 0
        
        # Fix semicolons after commas pattern
        # Pattern: comma followed by semicolon
        content = re.sub(r',;', ',', content)
        
        # Count changes
        original_semicolon_comma_count = original_content.count(',;')
        new_semicolon_comma_count = content.count(',;')
        changes_made = original_semicolon_comma_count - new_semicolon_comma_count
        
        # Fix other specific issues
        fixes = [
            # Fix semicolon at end instead of comma for last property
            (r'"helpdoc_key":\s+"NAME";', '"helpdoc_key":             "NAME"'),
        ]
        
        for pattern, replacement in fixes:
            if re.search(pattern, content):
                content = re.sub(pattern, replacement, content)
                changes_made += 1
        
        if changes_made > 0:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"✅ Fixed {changes_made} syntax errors in auditIdentification.component.ts")
        else:
            print("❌ No syntax errors found to fix")
        
        return changes_made
    
    except Exception as e:
        print(f"❌ Error processing file: {e}")
        return 0

if __name__ == "__main__":
    total_changes = fix_audit_identification()
    print(f"\n🎯 Total syntax fixes applied: {total_changes}")