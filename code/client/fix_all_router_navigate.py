#!/usr/bin/env python3

import os
import re

def fix_router_navigate_syntax(content):
    """Fix router.navigate double object bracket syntax"""
    # More specific patterns
    patterns = [
        # Pattern 1: { queryParams: ..., { "reload": ... } }
        (r'(router\.navigate\([^)]+\],)\s*\{\s*queryParams:\s*([^}]+)\},\s*\{\s*["\']reload["\']\s*:\s*["\'][^"\']+["\']\s*\}\s*\)', r'\1 { queryParams: \2, skipLocationChange: false }'),
        
        # Pattern 2: { queryParams: ..., { "inherit": ... } }
        (r'(router\.navigate\([^)]+\],)\s*\{\s*queryParams:\s*([^}]+)\},\s*\{\s*["\']inherit["\']\s*:\s*["\'][^"\']+["\']\s*\}\s*\)', r'\1 { queryParams: \2, skipLocationChange: false }'),
        
        # Pattern 3: Missing parenthesis close
        (r'(router\.navigate\([^)]+\],)\s*\{\s*queryParams:\s*([^}]+)\},\s*\{\s*["\'][^"\']+["\']\s*:\s*["\'][^"\']+["\']\s*\}\s*\)', r'\1 { queryParams: \2, skipLocationChange: false })'),
    ]
    
    for pattern, replacement in patterns:
        content = re.sub(pattern, replacement, content)
    
    return content

def process_file(file_path):
    """Process a single file"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        content = fix_router_navigate_syntax(content)
        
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
    """Main function to process all TypeScript files"""
    fixed_count = 0
    # Get list of files with router.navigate issues
    files_to_fix = [
        "src/sm_client/app/components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetup.component.ts",
        "src/sm_client/app/components/supplierMaster/smCommodity/smCommodity.component.ts",
        "src/sm_client/app/components/supplierMaster/smAssociatedDocuments/smAssociatedDocuments.component.ts",
        "src/sm_client/app/components/supplierMaster/smAddress/smAddress.component.ts",
        "src/sm_client/app/components/supplierMaster/smQualitativeAnalysis/smQualitativeAnalysis.component.ts",
        "src/sm_client/app/components/supplierMaster/smPartCertification/smPartCertification.component.ts",
        "src/sm_client/app/components/supplierMaster/smProcessCapability/smProcessCapability.component.ts",
        "src/sm_client/app/components/supplierMaster/smPartStatus/smPartStatus.component.ts",
        "src/sm_client/app/components/supplierMaster/smAssociatedSubtiers/smAssociatedSubtiers.component.ts",
        "src/sm_client/app/components/supplierMaster/smGeneral/smGeneral.component.ts",
        "src/sm_client/app/components/complaintHandling/chActionHistory/chActionHistory.component.ts",
        "src/sm_client/app/components/correctiveAction/caApprovals/caApprovals.component.ts",
        "src/sm_client/app/components/correctiveAction/caIdentification/caIdentification.component.ts",
        "src/sm_client/app/components/correctiveAction/correctiveAction.component.ts",
        "src/sm_client/app/components/correctiveAction/correctiveActionCommon.controller.ts"
    ]
    
    for file_path in files_to_fix:
        full_path = f"/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/{file_path}"
        if os.path.exists(full_path):
            if process_file(full_path):
                fixed_count += 1
    
    print(f"Total files fixed: {fixed_count}")

if __name__ == "__main__":
    main()
