#!/usr/bin/env python3
"""
Fix issues caused by the automated syntax fixes
Address specific problems that the regex patterns created
"""

import os
import re

def fix_ncapprovals_issues():
    """Fix specific issues in ncApprovals.component.ts that were created by automation"""
    file_path = "/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src/sm_client/app/components/nonconformance/ncApprovals/ncApprovals.component.ts"
    
    if not os.path.exists(file_path):
        return 0
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        changes = 0
        
        # Fix property declarations that got messed up by automation
        fixes = [
            # Fix property declarations with quotes and semicolons
            (r'"([a-zA-Z_$][a-zA-Z0-9_$]*)"\s*:\s*([^;]+);,', r'\1: \2;'),
            (r'"([a-zA-Z_$][a-zA-Z0-9_$]*)"\s*:\s*([^,]+),', r'\1: \2;'),
            
            # Fix specific broken lines we can see
            (r'"ncApprovalsGridHelper"\s*:\s*GridHelper;,', r'ncApprovalsGridHelper: GridHelper;'),
            (r'"updateCommentsAttachSettings"\s*:\s*TipAttachmentSettings;,', r'updateCommentsAttachSettings: TipAttachmentSettings;'),
            (r'"stateName"\s*:\s*string;,', r'stateName: string;'),
            (r'"stateParams"\s*:\s*any;,', r'stateParams: any;'),
            (r'"ncApprovalsGridData"\s*:\s*NcAppr\[\]\s*=\s*\[\];,', r'ncApprovalsGridData: NcAppr[] = [];'),
            (r'"ncApprovalsgridCanEdit"\s*:\s*boolean\s*=\s*false;,', r'ncApprovalsgridCanEdit: boolean = false;'),
            (r'"ncApprovalsGridConfig"\s*:\s*TipGridConfig<NcAppr>;,', r'ncApprovalsGridConfig: TipGridConfig<NcAppr>;'),
            (r'"addApprovalGrp"\s*:\s*boolean;,', r'addApprovalGrp: boolean;'),
            (r'"selectedRowData"\s*:\s*NcAppr;,', r'selectedRowData: NcAppr;'),
            (r'"previousComments"\s*:\s*string;,', r'previousComments: string;'),
            (r'"nextStatusAssignee"\s*:\s*string;,', r'nextStatusAssignee: string;'),
            (r'"loginIdGridConfig"\s*:\s*TipGridConfig<GApprGroupsToLoginRel>;,', r'loginIdGridConfig: TipGridConfig<GApprGroupsToLoginRel>;'),
            (r'"approveStatus"\s*:\s*string;,', r'approveStatus: string;'),
            (r'"loginIdContainer"\s*:\s*string\s*=\s*\'loginIdContainer\';,', r'loginIdContainer: string = \'loginIdContainer\';'),
            (r'"ApprPassword"\s*:\s*string;,', r'ApprPassword: string;'),
            (r'"splittedWarningMsgs"\s*:\s*string\[\];,', r'splittedWarningMsgs: string[];'),
            
            # Fix object value issues
            (r':\s*value,', ': ""'),
            (r':\s*value;', ': ""'),
            (r':\s*value}', ': ""}'),
            
            # Fix config calls
            (r'config\(\{\s*forceIsoDateParsing:\s*false\}\)\s*;', r'config({\n\t\t\tforceIsoDateParsing: false});'),
            
            # Fix switch statement
            (r'case\s+"stateChange":\s*value,\s*\}', r'case "stateChange": {'),
            
            # Fix break statements
            (r'break;,', r'break;'),
            (r'break,', r'break;'),
        ]
        
        for pattern, replacement in fixes:
            new_content = re.sub(pattern, replacement, content)
            if new_content != content:
                content = new_content
                changes += 1
        
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"✅ Fixed {changes} automation issues in ncApprovals.component.ts")
            return changes
        
        return 0
    
    except Exception as e:
        print(f"❌ Error fixing ncApprovals: {e}")
        return 0

def fix_common_automation_issues():
    """Fix common issues across multiple files"""
    fixes_applied = 0
    
    # Find all TypeScript files that might have issues
    for root, dirs, files in os.walk('/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src'):
        for file in files:
            if file.endswith('.component.ts'):
                file_path = os.path.join(root, file)
                
                try:
                    with open(file_path, 'r', encoding='utf-8') as f:
                        content = f.read()
                    
                    original_content = content
                    
                    # Common fixes for automation issues
                    fixes = [
                        # Fix quoted property names that shouldn't be quoted
                        (r'^(\s*)"([a-zA-Z_$][a-zA-Z0-9_$]*)"\s*:\s*([^;]+);$', r'\1\2: \3;'),
                        
                        # Fix object values that got replaced with 'value'
                        (r'(\w+):\s*value([,};\n])', r'\1: ""\2'),
                        
                        # Fix missing object closing braces
                        (r'};$', r'}'),
                        
                        # Fix double semicolons
                        (r';;+', r';'),
                        
                        # Fix trailing comma-semicolon
                        (r',;', r';'),
                    ]
                    
                    for pattern, replacement in fixes:
                        content = re.sub(pattern, replacement, content, flags=re.MULTILINE)
                    
                    if content != original_content:
                        with open(file_path, 'w', encoding='utf-8') as f:
                            f.write(content)
                        fixes_applied += 1
                
                except Exception as e:
                    continue
    
    return fixes_applied

def main():
    print("🔧 Fixing issues caused by automated syntax fixes...")
    
    # Fix specific ncApprovals issues
    ncapprovals_fixes = fix_ncapprovals_issues()
    
    # Fix common automation issues across files
    common_fixes = fix_common_automation_issues()
    
    print(f"✅ Fixed automation issues in ncApprovals: {ncapprovals_fixes}")
    print(f"✅ Fixed common issues across {common_fixes} files")
    
    print(f"\n🎯 Total fixes applied: {ncapprovals_fixes + common_fixes}")

if __name__ == "__main__":
    main()