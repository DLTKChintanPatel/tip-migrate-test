#!/usr/bin/env python3
"""
Fix syntax errors in the files with highest error concentration
Target the top files identified by TypeScript compilation analysis
"""

import os
import re
import subprocess

# Top problematic files from analysis
TOP_FILES = [
    "src/sm_client/app/components/shopFloorExecution/shopFloorExecution.component.ts",
    "src/sm_client/app/components/nonconformance/ncDisposition/ncDisposition.component.ts", 
    "src/sm_client/app/components/nonconformance/ncDiscrepancy/ncDiscrepancy.component.ts",
    "src/sm_client/app/components/nonconformance/ncIdentification/ncIdentification.component.ts",
    "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component.ts",
    "src/sm_client/app/components/supplierMaster/smGeneral/smGeneral.component.ts",
    "src/sm_client/app/components/nonconformance/ncApprovals/ncApprovals.component.ts",
    "src/sm_client/app/components/complaintHandling/chEvaluation/chEvaluation.component.ts"
]

def fix_common_syntax_patterns(content):
    """Fix common syntax error patterns"""
    original_content = content
    changes_made = 0
    
    # Common patterns to fix
    patterns = [
        # Fix semicolons after commas
        (r',;', ','),
        
        # Fix missing commas in object/array literals (be careful with this)
        (r'"([^"]+)"\s*:\s*([^,}\]]+)\s*\n\s*"', r'"\1": \2,\n    "'),
        
        # Fix single slash comments
        (r'^(\s*)/ ', r'\1// '),
        (r'^(\s*)/([A-Za-z0-9_$@#%])', r'\1//\2'),
        
        # Fix missing semicolons at end of statements (conservative)
        (r'(\w|\)|\])\s*\n(\s*)(if|for|while|return|let|const|var|this\.)', r'\1;\n\2\3'),
        
        # Fix double semicolons
        (r';;', ';'),
        
        # Fix missing colons in object properties
        (r'"([^"]+)"\s+([^:,}]+),', r'"\1": \2,'),
        
        # Fix trailing commas in function calls that cause issues
        (r',\s*\)', ')'),
    ]
    
    for pattern, replacement in patterns:
        before_count = content.count(pattern) if isinstance(pattern, str) else len(re.findall(pattern, content))
        content = re.sub(pattern, replacement, content)
        after_count = content.count(replacement) if isinstance(replacement, str) else len(re.findall(replacement, content))
        
        # Count actual changes (rough estimate)
        if before_count > 0:
            changes_made += before_count
    
    return content, changes_made

def fix_file_syntax_errors(file_path):
    """Fix syntax errors in a specific file"""
    full_path = f"/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/{file_path}"
    
    if not os.path.exists(full_path):
        print(f"❌ File not found: {file_path}")
        return 0
    
    try:
        with open(full_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Apply syntax fixes
        content, changes_made = fix_common_syntax_patterns(content)
        
        if content != original_content:
            with open(full_path, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"✅ Fixed ~{changes_made} syntax issues in {os.path.basename(file_path)}")
            return changes_made
        else:
            print(f"ℹ️  No syntax fixes needed in {os.path.basename(file_path)}")
            return 0
    
    except Exception as e:
        print(f"❌ Error processing {file_path}: {e}")
        return 0

def get_error_count_for_file(file_path):
    """Get current error count for a specific file"""
    try:
        result = subprocess.run(
            ['npx', 'tsc', '--noEmit', '--skipLibCheck'], 
            cwd='/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client',
            capture_output=True, 
            text=True
        )
        
        # Count errors for this specific file
        file_errors = [line for line in result.stderr.split('\n') if file_path in line and 'error TS' in line]
        return len(file_errors)
    
    except Exception as e:
        print(f"❌ Error checking file errors: {e}")
        return 0

def main():
    print("🎯 Fixing syntax errors in top problematic files...")
    
    total_changes = 0
    
    for file_path in TOP_FILES:
        print(f"\n🔧 Processing {os.path.basename(file_path)}...")
        
        # Get initial error count for this file
        initial_errors = get_error_count_for_file(file_path)
        print(f"   Initial errors: {initial_errors}")
        
        if initial_errors > 0:
            changes_made = fix_file_syntax_errors(file_path)
            total_changes += changes_made
            
            if changes_made > 0:
                # Check errors after fix
                final_errors = get_error_count_for_file(file_path)
                print(f"   Final errors: {final_errors}")
                print(f"   Reduction: {initial_errors - final_errors} errors")
        else:
            print(f"   ✅ No errors found in this file")
    
    print(f"\n🎆 Total syntax changes applied: {total_changes}")
    
    # Get final overall error count
    try:
        result = subprocess.run(
            ['npx', 'tsc', '--noEmit', '--skipLibCheck'], 
            cwd='/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client',
            capture_output=True, 
            text=True
        )
        
        final_error_count = len([line for line in result.stderr.split('\n') if 'error TS' in line])
        print(f"\n🎯 Final overall error count: {final_error_count}")
    
    except Exception as e:
        print(f"❌ Error getting final count: {e}")

if __name__ == "__main__":
    main()