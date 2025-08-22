#!/usr/bin/env python3
"""
SURGICAL FIX: Remove broken tipCodeMaintenance* module imports and references

This script addresses the 1,348 broken import errors by:
1. Removing import lines for non-existent tipCodeMaintenance modules
2. Removing these modules from @Component imports arrays
3. Preserving correct GenericCodeMaintenance imports

Pattern to fix:
- REMOVE: import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
- REMOVE: import { TipCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
- REMOVE: import { TipCodeMaintenanceHeaderButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';
- REMOVE: References to these in imports: [] arrays

PRESERVE:
- All GenericCodeMaintenance* component imports (these are correct)
"""

import os
import re
import sys
from pathlib import Path

def fix_tipcodemaintenance_imports():
    """Remove broken tipCodeMaintenance module imports and references"""
    
    src_path = Path('src')
    if not src_path.exists():
        print("❌ Error: src directory not found")
        return
    
    # Patterns for broken imports to remove
    broken_import_patterns = [
        r"import\s*\{\s*TipCodeMaintenanceModule\s*\}\s*from\s*['\"]src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance\.module['\"];\s*\n?",
        r"import\s*\{\s*TipCodeMaintenanceTabsModule\s*\}\s*from\s*['\"]src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceTabs/tipCodeMaintenanceTabs\.module['\"];\s*\n?",
        r"import\s*\{\s*TipCodeMaintenanceHeaderButtonRowModule\s*\}\s*from\s*['\"]src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow\.module['\"];\s*\n?",
        r"import\s*\{\s*TipCodeMaintenanceFormViewModule\s*\}\s*from\s*['\"]src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView\.module['\"];\s*\n?",
        r"import\s*\{\s*TipCodeMaintenanceListModule\s*\}\s*from\s*['\"]src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList\.module['\"];\s*\n?",
        r"import\s*\{\s*TipCodeMaintenanceQueryModule\s*\}\s*from\s*['\"]src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQuery/tipCodeMaintenanceQuery\.module['\"];\s*\n?",
        r"import\s*\{\s*TipCodeMaintenanceQueryButtonRowModule\s*\}\s*from\s*['\"]src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow\.module['\"];\s*\n?",
    ]
    
    # Patterns for broken references in imports arrays
    broken_reference_patterns = [
        r",?\s*TipCodeMaintenanceModule\s*,?",
        r",?\s*TipCodeMaintenanceTabsModule\s*,?", 
        r",?\s*TipCodeMaintenanceHeaderButtonRowModule\s*,?",
        r",?\s*TipCodeMaintenanceFormViewModule\s*,?",
        r",?\s*TipCodeMaintenanceListModule\s*,?",
        r",?\s*TipCodeMaintenanceQueryModule\s*,?",
        r",?\s*TipCodeMaintenanceQueryButtonRowModule\s*,?",
    ]
    
    files_modified = 0
    total_fixes = 0
    
    # Find all TypeScript files
    for ts_file in src_path.rglob('*.ts'):
        if ts_file.is_file():
            try:
                with open(ts_file, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                original_content = content
                file_fixes = 0
                
                # Remove broken import lines
                for pattern in broken_import_patterns:
                    matches = re.findall(pattern, content)
                    if matches:
                        content = re.sub(pattern, '', content)
                        file_fixes += len(matches)
                        print(f"  📝 Removed {len(matches)} broken import(s) from {ts_file}")
                
                # Remove broken references from imports arrays
                for pattern in broken_reference_patterns:
                    matches = re.findall(pattern, content)
                    if matches:
                        # Clean up references, being careful about commas
                        content = re.sub(pattern, '', content)
                        file_fixes += len(matches)
                        print(f"  🗑️  Removed {len(matches)} broken reference(s) from imports array in {ts_file}")
                
                # Clean up any double commas or trailing commas in imports arrays
                content = re.sub(r',\s*,', ',', content)  # Remove double commas
                content = re.sub(r',\s*\]', ']', content)  # Remove trailing commas before closing bracket
                content = re.sub(r'\[\s*,', '[', content)  # Remove leading commas after opening bracket
                
                if content != original_content:
                    with open(ts_file, 'w', encoding='utf-8') as f:
                        f.write(content)
                    files_modified += 1
                    total_fixes += file_fixes
                    
            except Exception as e:
                print(f"❌ Error processing {ts_file}: {e}")
    
    print(f"\n✅ SUCCESS: Fixed {total_fixes} broken tipCodeMaintenance imports in {files_modified} files")
    return files_modified, total_fixes

if __name__ == '__main__':
    print("🔧 SURGICAL FIX: Removing broken tipCodeMaintenance imports...")
    modified_files, total_fixes = fix_tipcodemaintenance_imports()
    
    if modified_files > 0:
        print(f"\n🎯 COMPLETE: {total_fixes} fixes applied to {modified_files} files")
        print("💡 Recommendation: Run 'npx tsc --noEmit --skipLibCheck' to verify fixes")
    else:
        print("\n💤 No broken tipCodeMaintenance imports found")