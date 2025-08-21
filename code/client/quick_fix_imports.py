#!/usr/bin/env python3
"""
PRODUCTION CRITICAL: Quick Angular Import Fixer
Fixes known import patterns without running build first
"""

import os
import re
from pathlib import Path

def fix_navigation_service_imports():
    """Fix NavigationService import paths systematically"""
    src_root = Path("src/sm_client/app")
    fixes = 0
    
    print("🔧 Fixing NavigationService imports...")
    
    # Find all TypeScript files
    for ts_file in src_root.rglob("*.ts"):
        if ts_file.is_file():
            try:
                with open(ts_file, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                if 'NavigationService' in content:
                    # Calculate correct relative path to services/navigation.service
                    levels_up = len(ts_file.relative_to(src_root).parts) - 1
                    correct_path = '../' * levels_up + 'services/navigation.service'
                    
                    # Fix various broken import patterns
                    patterns = [
                        r"import\s*{\s*NavigationService\s*}\s*from\s*['\"]([^'\"]*navigation\.service)['\"]",
                        r"import\s*{\s*NavigationService\s*}\s*from\s*['\"]([^'\"]+/services/navigation\.service)['\"]"
                    ]
                    
                    fixed = False
                    for pattern in patterns:
                        if re.search(pattern, content):
                            content = re.sub(
                                pattern,
                                f"import {{ NavigationService }} from '{correct_path}'",
                                content
                            )
                            fixed = True
                    
                    if fixed:
                        with open(ts_file, 'w', encoding='utf-8') as f:
                            f.write(content)
                        fixes += 1
                        print(f"  ✅ {ts_file}")
                        
            except Exception as e:
                continue
    
    return fixes

def remove_uirouter_imports():
    """Remove all @uirouter imports"""
    src_root = Path("src/sm_client/app")
    fixes = 0
    
    print("🔧 Removing UI-Router imports...")
    
    for ts_file in src_root.rglob("*.ts"):
        if ts_file.is_file():
            try:
                with open(ts_file, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                if '@uirouter/' in content:
                    original = content
                    
                    # Remove UI-Router imports
                    patterns = [
                        r"import\s*{[^}]*}\s*from\s*['\"]@uirouter/angular['\"];\s*\n?",
                        r"import\s*{[^}]*}\s*from\s*['\"]@uirouter/core['\"];\s*\n?",
                        r"import\s*{[^}]*}\s*from\s*['\"]@uirouter/rx['\"];\s*\n?"
                    ]
                    
                    for pattern in patterns:
                        content = re.sub(pattern, '', content, flags=re.MULTILINE)
                    
                    # Add NavigationService if UIRouter was removed and not present
                    if content != original and 'NavigationService' not in content and 'UIRouter' in original:
                        levels_up = len(ts_file.relative_to(src_root).parts) - 1
                        nav_path = '../' * levels_up + 'services/navigation.service'
                        
                        # Add import
                        import_line = f"// MIGRATION: UI-Router removed\nimport {{ NavigationService }} from '{nav_path}';\n"
                        
                        # Insert after other imports
                        if 'import' in content:
                            content = re.sub(
                                r'(import[^;]+;)',
                                r'\1\n' + import_line,
                                content,
                                count=1
                            )
                        else:
                            content = import_line + content
                    
                    if content != original:
                        with open(ts_file, 'w', encoding='utf-8') as f:
                            f.write(content)
                        fixes += 1
                        print(f"  ✅ {ts_file}")
                        
            except Exception as e:
                continue
    
    return fixes

def fix_constructor_patterns():
    """Fix constructor patterns from UIRouter to NavigationService"""
    src_root = Path("src/sm_client/app")
    fixes = 0
    
    print("🔧 Fixing constructor patterns...")
    
    for ts_file in src_root.rglob("*.ts"):
        if ts_file.is_file():
            try:
                with open(ts_file, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                if 'uiRouter: UIRouter' in content:
                    # Fix constructor parameters
                    content = re.sub(
                        r'uiRouter:\s*UIRouter',
                        'navigationService: NavigationService',
                        content
                    )
                    
                    # Fix method calls
                    content = re.sub(
                        r'this\.uiRouter\.stateService\.go\(',
                        'this.navigationService.goToState(',
                        content
                    )
                    
                    with open(ts_file, 'w', encoding='utf-8') as f:
                        f.write(content)
                    fixes += 1
                    print(f"  ✅ {ts_file}")
                        
            except Exception as e:
                continue
    
    return fixes

if __name__ == "__main__":
    print("🚀 PRODUCTION CRITICAL: Quick Angular Import Fixes")
    print("=" * 50)
    
    nav_fixes = fix_navigation_service_imports()
    ui_fixes = remove_uirouter_imports()  
    constructor_fixes = fix_constructor_patterns()
    
    total = nav_fixes + ui_fixes + constructor_fixes
    
    print("=" * 50)
    print("✅ QUICK FIXES COMPLETE:")
    print(f"  NavigationService imports: {nav_fixes}")
    print(f"  UI-Router removals: {ui_fixes}")
    print(f"  Constructor fixes: {constructor_fixes}")
    print(f"  Total fixes: {total}")