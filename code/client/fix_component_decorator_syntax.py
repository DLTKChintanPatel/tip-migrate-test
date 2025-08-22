#!/usr/bin/env python3
"""
SURGICAL FIX: Component Decorator Syntax
Fix missing closing parenthesis in @Component decorators for standalone components
Only targets the 22 tipBasicComponents with TS1005 errors
"""

import os
import re

# Exact file paths with TS1005 errors
ERROR_FILES = [
    'src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar-camera/tip-attachment-bar-camera.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar-content/tip-attachment-bar-content.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar-core.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar-list/tip-attachment-bar-list.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar-maintenance/tip-attachment-bar-dm-insert/tip-attachment-bar-dm-insert.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar-maintenance/tip-attachment-bar-file-insert/tip-attachment-bar-file-insert.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar-maintenance/tip-attachment-bar-link-url/tip-attachment-bar-link-url.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar-maintenance/tip-attachment-bar-maintenance.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-email-report/tip-email-report.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-gantt/tip-gantt.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-list-common-config/tip-list-common-config.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-nav-bar/tip-nav-bar.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-node-view/tip-node-view.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/auto-growable-text-box/auto-growable-text-box.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component.ts'
]

def fix_component_decorator_syntax(file_path):
    """Fix missing closing parenthesis in @Component decorator"""
    if not os.path.exists(file_path):
        print(f"❌ File not found: {file_path}")
        return False
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Pattern to match @Component decorator with missing closing parenthesis
        # Looks for: @Component({ ... standalone: true\n}
        # Replaces with: @Component({ ... standalone: true\n})
        pattern = r'(@Component\s*\(\s*\{[^}]*standalone:\s*true[^}]*)\n\s*\}\s*\n'
        replacement = r'\1\n})\n'
        
        content = re.sub(pattern, replacement, content, flags=re.MULTILINE | re.DOTALL)
        
        # Alternative pattern for cases where there might be imports after standalone
        pattern2 = r'(@Component\s*\(\s*\{[^}]*)\n\s*\}\s*\n(?=\s*export\s+class)'
        replacement2 = r'\1\n})\n'
        
        content = re.sub(pattern2, replacement2, content, flags=re.MULTILINE | re.DOTALL)
        
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"✅ Fixed decorator syntax in {os.path.basename(file_path)}")
            return True
        else:
            print(f"ℹ️ No changes needed in {os.path.basename(file_path)}")
            return False
            
    except Exception as e:
        print(f"❌ Error fixing {file_path}: {e}")
        return False

def main():
    """Execute surgical decorator syntax fix"""
    print("🔧 SURGICAL FIX: Component Decorator Syntax")
    print("Fixing missing closing parenthesis in @Component decorators")
    print("=" * 60)
    
    fixed_count = 0
    
    for file_path in ERROR_FILES:
        if fix_component_decorator_syntax(file_path):
            fixed_count += 1
    
    print("\n" + "=" * 60)
    print(f"🎯 SURGICAL FIX COMPLETE!")
    print(f"✅ Fixed {fixed_count} component decorator syntax issues")
    print("🔍 Run 'npx tsc --noEmit --skipLibCheck' to verify all errors are resolved")

if __name__ == "__main__":
    main()