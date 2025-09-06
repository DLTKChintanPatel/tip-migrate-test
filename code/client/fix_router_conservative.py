#!/usr/bin/env python3

import os
import re

def fix_router_navigate_conservative(content):
    """Conservative fix for router.navigate extra parentheses"""
    # Pattern: router.navigate([...]])); 
    # Fix to: router.navigate([...]]);
    patterns = [
        # Extra parenthesis at end of router.navigate
        (r'(router\.navigate\(\[[^\]]+\]\))\);', r'\1;'),
        # Double closing brackets in router.navigate
        (r'(router\.navigate\(\[[^\]]+)\]\]\);', r'\1]);'),
    ]
    
    for pattern, replacement in patterns:
        content = re.sub(pattern, replacement, content)
    
    return content

def process_file(file_path):
    """Process a single file conservatively"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        content = fix_router_navigate_conservative(content)
        
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"Fixed: {file_path}")
            return True
        return False
    except Exception as e:
        print(f"Error processing {file_path}: {e}")
        return False

def main():
    """Process specific problematic files"""
    fixed_count = 0
    
    # Focus on top error files
    problem_files = [
        "src/sm_client/app/components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroup.component.ts",
        "src/sm_client/app/components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroupList/acSecurityGroupList.component.ts",
        "src/sm_client/app/components/accessControl/businessUnitSetup/businessUnitList/businessUnitList.component.ts",
        "src/sm_client/app/components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetup.component.ts",
    ]
    
    for file_path in problem_files:
        full_path = f"/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/{file_path}"
        if os.path.exists(full_path):
            if process_file(full_path):
                fixed_count += 1
    
    print(f"Total files fixed: {fixed_count}")

if __name__ == "__main__":
    main()
