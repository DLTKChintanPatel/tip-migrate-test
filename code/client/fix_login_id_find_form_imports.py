#!/usr/bin/env python3
"""
SURGICAL FIX: Fix all TipLoginIdFindFormModule imports

This script fixes 143 files with 178 broken import references:

1. Changes import statement:
   FROM: import { TipLoginIdFindFormModule } from 'src/sm_client/app/components/tipBasicComponents/tip-login-id-find-form/tip-login-id-find-form.module';
   TO:   import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

2. Changes all references in @Component imports arrays:
   FROM: TipLoginIdFindFormModule
   TO:   LoginIdFindFormModule
"""

import os
import re
from pathlib import Path

def fix_login_id_find_form_imports():
    """Fix all TipLoginIdFindFormModule imports and references"""
    
    src_path = Path('src')
    if not src_path.exists():
        print("❌ Error: src directory not found")
        return
    
    files_modified = 0
    import_fixes = 0
    reference_fixes = 0
    
    # Pattern to match the broken import statement
    broken_import_pattern = r"import\s*\{\s*TipLoginIdFindFormModule\s*\}\s*from\s*['\"]src/sm_client/app/components/tipBasicComponents/tip-login-id-find-form/tip-login-id-find-form\.module['\"];"
    correct_import = "import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';"
    
    # Pattern to match references in @Component imports arrays and other usages
    reference_pattern = r"\bTipLoginIdFindFormModule\b"
    correct_reference = "LoginIdFindFormModule"
    
    # Find all TypeScript files
    for ts_file in src_path.rglob('*.ts'):
        if ts_file.is_file():
            try:
                with open(ts_file, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                original_content = content
                file_import_fixes = 0
                file_reference_fixes = 0
                
                # Fix broken import statements
                import_matches = re.findall(broken_import_pattern, content)
                if import_matches:
                    content = re.sub(broken_import_pattern, correct_import, content)
                    file_import_fixes = len(import_matches)
                    import_fixes += file_import_fixes
                    print(f"  📝 Fixed {file_import_fixes} import statement(s) in {ts_file}")
                
                # Fix all references to TipLoginIdFindFormModule
                reference_matches = re.findall(reference_pattern, content)
                if reference_matches:
                    content = re.sub(reference_pattern, correct_reference, content)
                    file_reference_fixes = len(reference_matches)
                    reference_fixes += file_reference_fixes
                    print(f"  🔗 Fixed {file_reference_fixes} reference(s) in {ts_file}")
                
                # Write back if changes were made
                if content != original_content:
                    with open(ts_file, 'w', encoding='utf-8') as f:
                        f.write(content)
                    files_modified += 1
                    
            except Exception as e:
                print(f"❌ Error processing {ts_file}: {e}")
    
    total_fixes = import_fixes + reference_fixes
    print(f"\n✅ SUCCESS: Fixed {total_fixes} TipLoginIdFindFormModule issues in {files_modified} files")
    print(f"   📝 Import statements fixed: {import_fixes}")
    print(f"   🔗 References fixed: {reference_fixes}")
    return files_modified, total_fixes

if __name__ == '__main__':
    print("🔧 SURGICAL FIX: Fixing TipLoginIdFindFormModule imports and references...")
    modified_files, total_fixes = fix_login_id_find_form_imports()
    
    if modified_files > 0:
        print(f"\n🎯 COMPLETE: Fixed {total_fixes} issues in {modified_files} files")
        print("💡 Recommendation: Run 'npx tsc --noEmit --skipLibCheck' to verify fixes")
        print("🚀 This should significantly reduce TypeScript compilation errors!")
    else:
        print("\n💤 No TipLoginIdFindFormModule issues found")