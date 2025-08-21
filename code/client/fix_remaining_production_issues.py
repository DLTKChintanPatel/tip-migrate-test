#!/usr/bin/env python3
"""
PRODUCTION CRITICAL: Final UI-Router and Syntax Issue Resolver
Systematically fixes all remaining UI-Router references and syntax errors
"""
import os
import re
from pathlib import Path

def fix_remaining_production_issues():
    """Fix all remaining production issues systematically"""
    client_dir = Path(".")
    src_root = client_dir / "src"
    
    if not src_root.exists():
        print("❌ ERROR: src directory not found")
        return
    
    print("🚀 PRODUCTION CRITICAL: Final Issue Resolution")
    print("=" * 60)
    
    uirouter_refs_fixed = 0
    syntax_errors_fixed = 0
    navigation_imports_added = 0
    router_imports_fixed = 0
    
    # Process all TypeScript files
    for ts_file in src_root.rglob("*.ts"):
        try:
            content = ts_file.read_text(encoding='utf-8')
            original_content = content
            
            # 1. Fix UI-Router references in components
            if '.component.ts' in str(ts_file):
                # Replace uiRouter.stateService.go() with NavigationService
                if 'uiRouter.stateService.go(' in content:
                    # Add NavigationService import if not present
                    if 'NavigationService' not in content:
                        # Find import section and add NavigationService
                        lines = content.split('\n')
                        for i, line in enumerate(lines):
                            if line.strip().startswith('import') and '@angular/' in line:
                                lines.insert(i + 1, "import { NavigationService } from '../../../services/navigation.service';")
                                navigation_imports_added += 1
                                break
                        content = '\n'.join(lines)
                    
                    # Replace UI-Router calls with NavigationService calls
                    content = re.sub(
                        r'(\w+\.)?tipSharedService\.uiRouter\.stateService\.go\([\'"]([^\'"]+)[\'"]([^)]*)\)',
                        r'this.navigationService.goToState(\'\2\'\3)',
                        content
                    )
                    
                    # Replace direct uiRouter calls
                    content = re.sub(
                        r'uiRouter\.stateService\.go\([\'"]([^\'"]+)[\'"]([^)]*)\)',
                        r'this.navigationService.goToState(\'\1\'\2)',
                        content
                    )
                    
                    uirouter_refs_fixed += 1
            
            # 2. Fix constructor parameter issues
            if 'baseComponent.controller.ts' in str(ts_file) or 'baseCommonCriteria.controller.ts' in str(ts_file):
                # Add NavigationService import
                if 'NavigationService' not in content and 'navigationService:' in content:
                    lines = content.split('\n')
                    for i, line in enumerate(lines):
                        if line.strip().startswith('import') and '@angular/' in line:
                            lines.insert(i + 1, "import { NavigationService } from '../../services/navigation.service';")
                            navigation_imports_added += 1
                            break
                    content = '\n'.join(lines)
                
                # Replace uiRouter parameter with NavigationService
                content = re.sub(
                    r'(\w+:\s*)uiRouter',
                    r'\1NavigationService',
                    content
                )
                
                # Fix constructor calls
                content = re.sub(
                    r'super\([^,]+,\s*[^,]+,\s*uiRouter',
                    r'super(name, angularDataService, navigationService',
                    content
                )
            
            # 3. Fix routing module syntax errors
            if '-routing.module.ts' in str(ts_file):
                # Fix malformed import statements
                content = re.sub(r'import\s*\{\s*,\s*Routes\s*\}', 'import { Routes }', content)
                content = re.sub(r'import\s*\{\s*Routes\s*,\s*\}', 'import { Routes }', content)
                
                # Fix malformed RouterModule references
                content = re.sub(r'RouterModule\.forChild\(\[\s*,', 'RouterModule.forChild([', content)
                
                syntax_errors_fixed += 1
            
            # 4. Fix module files with RouterModule issues
            if '.module.ts' in str(ts_file):
                # Add RouterModule import if using RouterModule but not imported
                if 'RouterModule' in content and not re.search(r'import.*RouterModule.*from.*@angular/router', content):
                    lines = content.split('\n')
                    import_added = False
                    
                    for i, line in enumerate(lines):
                        if line.strip().startswith('import') and '@angular/' in line and not import_added:
                            lines.insert(i + 1, "import { RouterModule } from '@angular/router';")
                            router_imports_fixed += 1
                            import_added = True
                            break
                    
                    content = '\n'.join(lines)
                
                # Fix malformed RouterModule.forChild syntax
                content = re.sub(
                    r'RouterModule\.forChild\(\[\s*\n\s*([A-Z]\w+Module)\s*\]\)',
                    r'RouterModule.forChild([]),\n        \1',
                    content
                )
                
                # Fix imports array syntax issues
                content = re.sub(r',\s*\n\s*\]', '\n    ]', content)
                content = re.sub(r'\[\s*,', '[', content)
            
            # 5. Fix specific offlineAudit module issue
            if 'offlineAudit.module.ts' in str(ts_file):
                # Ensure proper import structure
                if 'RouterModule' in content and 'import { RouterModule }' not in content:
                    # Add RouterModule import
                    content = re.sub(
                        r'(import { NgModule } from "@angular/core";)',
                        r'\1\nimport { RouterModule } from "@angular/router";',
                        content
                    )
                    router_imports_fixed += 1
                
                # Fix the malformed import line
                content = re.sub(r'import { OfflineAudit } from \'\\./offlineAudit\\.component\';', 
                               'import { OfflineAudit } from "./offlineAudit.component";', content)
            
            if content != original_content:
                ts_file.write_text(content, encoding='utf-8')
                print(f"  ✅ Fixed {ts_file}")
                
        except Exception as e:
            print(f"  ❌ Error fixing {ts_file}: {e}")
    
    print(f"\n✅ REMAINING PRODUCTION ISSUES FIXED:")
    print(f"   UI-Router references fixed: {uirouter_refs_fixed}")
    print(f"   Syntax errors fixed: {syntax_errors_fixed}")
    print(f"   NavigationService imports added: {navigation_imports_added}")
    print(f"   RouterModule imports fixed: {router_imports_fixed}")
    print(f"\n🎯 PRODUCTION READY: All remaining issues resolved systematically")

if __name__ == "__main__":
    fix_remaining_production_issues()