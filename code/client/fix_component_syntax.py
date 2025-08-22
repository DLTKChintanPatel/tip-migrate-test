#!/usr/bin/env python3
"""
Fix @Component decorator syntax errors - missing closing parentheses
"""

import os
import re

# Files that need syntax fixes
FILES_TO_FIX = [
    'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar-camera/tip-attachment-bar-camera.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar-content/tip-attachment-bar-content.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar-core.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar-list/tip-attachment-bar-list.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar-maintenance/tip-attachment-bar-dm-insert/tip-attachment-bar-dm-insert.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar-maintenance/tip-attachment-bar-file-insert/tip-attachment-bar-file-insert.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar-maintenance/tip-attachment-bar-link-url/tip-attachment-bar-link-url.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar-maintenance/tip-attachment-bar-maintenance.component.ts',
    'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component.ts'
]

def fix_component_syntax(file_path):
    """Fix missing closing parenthesis in @Component decorator"""
    if not os.path.exists(file_path):
        return False
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Fix missing closing parenthesis after @Component decorator
        # Pattern: @Component({ ... }\n})
        pattern = r'(@Component\s*\{[^}]*\})\s*\n(\})\s*\nexport class'
        replacement = r'\1)\nexport class'
        
        content = re.sub(pattern, replacement, content, flags=re.DOTALL)
        
        # Alternative pattern for components with no imports
        pattern2 = r'(@Component\s*\{[^}]*)\s*\n(\})\s*\nexport class'
        replacement2 = r'\1\n})\nexport class'
        
        content = re.sub(pattern2, replacement2, content, flags=re.DOTALL)
        
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"✅ Fixed syntax in {os.path.basename(file_path)}")
            return True
        
        return False
        
    except Exception as e:
        print(f"❌ Error fixing {file_path}: {e}")
        return False

def main():
    """Fix all component syntax errors"""
    print("🔧 FIXING COMPONENT DECORATOR SYNTAX")
    
    fixed_count = 0
    for file_path in FILES_TO_FIX:
        if fix_component_syntax(file_path):
            fixed_count += 1
    
    print(f"\n✅ Fixed syntax in {fixed_count} files")

if __name__ == "__main__":
    main()