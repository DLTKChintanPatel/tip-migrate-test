#!/usr/bin/env python3
"""
PRODUCTION CRITICAL: Final Syntax Fix
Fixes remaining specific syntax errors
"""
import os
import re
from pathlib import Path

def fix_remaining_syntax():
    """Fix remaining specific syntax errors"""
    client_dir = Path(".")
    src_root = client_dir / "src"
    
    if not src_root.exists():
        print("❌ ERROR: src directory not found")
        return
    
    print("🔧 Fixing final syntax errors...")
    
    # Specific files with known issues
    error_files = [
        "src/sm_client/app/components/accessControl/loginId/exportLicenseList/exportLicenseList.module.ts",
        "src/sm_client/app/components/accessControl/loginId/loginIdProgramCodeAccess/loginIdProgramCodeAccess.module.ts", 
        "src/sm_client/app/components/accessControl/loginId/loginIdProjectAccess/loginIdProjectAccess.module.ts",
        "src/sm_client/app/components/accessControl/loginId/loginIdSupplierAccess/loginIdSupplierAccess.module.ts",
        "src/sm_client/app/components/auditAdministration/amToCaRelationReport/amToCaRelationReport.module.ts",
        "src/sm_client/app/components/auditAdministration/auditCompletionReport/auditCompletionReport.module.ts",
        "src/sm_client/app/components/auditAdministration/auditScheduleCalendarReport/auditScheduleCalendarReport.module.ts",
        "src/sm_client/app/components/auditAdministration/auditScheduleReport/auditScheduleReport.module.ts",
        "src/sm_client/app/components/codeMaintenance/dmType/dmTypeUiConfig/dmTypeUiConfigDmParentDocument/dmTypeUiConfigDmParentDocument.module.ts",
        "src/sm_client/app/components/codeMaintenance/events/eventsUiConfig/eventsUiConfig.module.ts"
    ]
    
    fixed_count = 0
    
    for file_path in error_files:
        ts_file = Path(file_path)
        if ts_file.exists():
            try:
                content = ts_file.read_text(encoding='utf-8')
                original_content = content
                
                # Fix exports being outside of module declaration
                content = re.sub(
                    r'(\]\s*,?\s*\}\s*)\n\s*(exports?\s*:.*)',
                    r'\1\n  \2',
                    content,
                    flags=re.MULTILINE | re.DOTALL
                )
                
                # Fix missing comma before exports
                content = re.sub(
                    r'(\]\s*)\n(\s*exports?\s*:)',
                    r'\1,\n\2',
                    content,
                    flags=re.MULTILINE
                )
                
                # Fix missing comma at end of arrays
                content = re.sub(
                    r'(\w+Module)\s*\n(\s*\]\s*,?\s*\n\s*declarations)',
                    r'\1\n\2',
                    content,
                    flags=re.MULTILINE
                )
                
                # Fix line ending issues where exports appears outside NgModule
                content = re.sub(
                    r'(\}\s*)\nexports',
                    r'\1,\n  exports',
                    content
                )
                
                if content != original_content:
                    ts_file.write_text(content, encoding='utf-8')
                    fixed_count += 1
                    print(f"  ✅ {ts_file}")
                    
            except Exception as e:
                print(f"  ❌ Error fixing {ts_file}: {e}")
    
    print(f"\n✅ FINAL SYNTAX FIXES COMPLETE: {fixed_count} files fixed")

if __name__ == "__main__":
    fix_remaining_syntax()