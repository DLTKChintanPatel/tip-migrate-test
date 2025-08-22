#!/usr/bin/env python3
"""
SAFE SURGICAL FIX: Add missing closing parenthesis to @Component decorators
Only fixes the exact pattern: } followed by newline + export class
"""

import os

# Exact list of files with the syntax errors
FILES_TO_FIX = [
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
    'src/sm_client/app/components/tipBasicComponents/tip-email-report/tip-email-report.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-gantt/tip-gantt.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-list-common-config/tip-list-common-config.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-node-view/tip-node-view.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/auto-growable-text-box/auto-growable-text-box.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component.ts'
]

def fix_single_file(file_path):
    """Fix missing closing parenthesis in a single file"""
    if not os.path.exists(file_path):
        print(f"❌ File not found: {file_path}")
        return False
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Simple and safe replacement: change }\nexport class to })\nexport class
        # This is specific to the pattern we identified
        content = content.replace('}\nexport class', '})\nexport class')
        content = content.replace('}\n\nexport class', '})\n\nexport class')
        
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            filename = os.path.basename(file_path)
            print(f"✅ Fixed {filename}")
            return True
        else:
            filename = os.path.basename(file_path)
            print(f"ℹ️ No change needed in {filename}")
            return False
            
    except Exception as e:
        print(f"❌ Error fixing {file_path}: {e}")
        return False

def main():
    """Execute safe parenthesis fix"""
    print("🔧 SAFE SURGICAL FIX: Component Decorator Parenthesis")
    print("Adding missing closing parenthesis to @Component decorators")
    print("=" * 60)
    
    fixed_count = 0
    
    for file_path in FILES_TO_FIX:
        if fix_single_file(file_path):
            fixed_count += 1
    
    print("\n" + "=" * 60)
    print(f"✅ Fixed {fixed_count} files")
    print("🔍 Check TypeScript errors with: npx tsc --noEmit --skipLibCheck")

if __name__ == "__main__":
    main()