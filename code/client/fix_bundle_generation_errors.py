#!/usr/bin/env python3
"""
Fix the critical errors preventing bundle generation:
- Wrong import paths with too many '../'
- Missing TIP component imports 
- Duplicate TipAttachmentBarComponent imports
"""

import os
import re
import glob

def fix_wrong_import_paths():
    """Fix import paths that have too many '../' levels"""
    print("🔧 Fixing wrong import paths...")
    
    # Find all components with wrong paths
    pattern = "src/sm_client/app/components/**/*.ts"
    files = glob.glob(pattern, recursive=True)
    
    fixes_applied = 0
    for file_path in files:
        if not os.path.exists(file_path):
            continue
            
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # Fix paths that have too many '../'
            wrong_patterns = [
                (r'\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/tipBasicComponents\/', 
                 'src/sm_client/app/components/tipBasicComponents/'),
                (r'\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/tipBasicComponents\/', 
                 'src/sm_client/app/components/tipBasicComponents/'),
                (r'\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/tipBasicComponents\/', 
                 'src/sm_client/app/components/tipBasicComponents/'),
                (r'\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/tipBasicComponents\/', 
                 'src/sm_client/app/components/tipBasicComponents/'),
                (r'\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/tipBasicComponents\/', 
                 'tipBasicComponents/'),
            ]
            
            modified = False
            for wrong_pattern, correct_replacement in wrong_patterns:
                if re.search(wrong_pattern, content):
                    content = re.sub(wrong_pattern, correct_replacement, content)
                    modified = True
            
            if modified:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                fixes_applied += 1
                print(f"✅ Fixed paths in: {file_path}")
        
        except Exception as e:
            continue
    
    print(f"Fixed import paths in {fixes_applied} files")
    return fixes_applied

def add_missing_tip_components():
    """Add imports for missing TIP components"""
    print("🔧 Adding missing TIP component imports...")
    
    missing_components = {
        'tip-code-maintenance': {
            'import': "import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';",
            'component': 'GenericCodeMaintenanceComponent'
        },
        'tip-code-maintenance-header-button-row': {
            'import': "import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';",
            'component': 'GenericCodeMaintenanceHeaderButtonRowComponent'
        },
        'tip-code-maintenance-tabs': {
            'import': "import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';",
            'component': 'GenericCodeMaintenanceTabsComponent'
        },
        'tip-code-maintenance-list': {
            'import': "import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';",
            'component': 'GenericCodeMaintenanceListComponent'
        },
        'tip-code-maintenance-form-view': {
            'import': "import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';",
            'component': 'GenericCodeMaintenanceFormViewComponent'
        }
    }
    
    pattern = "src/sm_client/app/components/**/*.component.ts"
    files = glob.glob(pattern, recursive=True)
    
    fixes_applied = 0
    for file_path in files:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # Check if the file contains any of the missing component selectors in template
            template_pattern = r"templateUrl:\s*['\"]([^'\"]+)['\"]"
            template_match = re.search(template_pattern, content)
            
            if not template_match:
                continue
            
            template_path = template_match.group(1)
            if template_path.startswith('./'):
                template_file = os.path.join(os.path.dirname(file_path), template_path[2:])
            else:
                template_file = os.path.join(os.path.dirname(file_path), template_path)
            
            if not os.path.exists(template_file):
                continue
                
            try:
                with open(template_file, 'r', encoding='utf-8') as tf:
                    template_content = tf.read()
            except:
                continue
            
            modified = False
            for selector, info in missing_components.items():
                if f'<{selector}' in template_content:
                    # Check if component is already imported
                    if info['component'] not in content:
                        # Add import
                        import_lines = re.findall(r'^import.*?;$', content, re.MULTILINE)
                        if import_lines:
                            last_import = import_lines[-1]
                            content = content.replace(last_import, last_import + '\n' + info['import'])
                        
                        # Add to imports array
                        imports_match = re.search(r'(imports:\s*\[)(.*?)(\])', content, re.DOTALL)
                        if imports_match:
                            before = imports_match.group(1)
                            current_imports = imports_match.group(2).strip()
                            after = imports_match.group(3)
                            
                            if current_imports and not current_imports.endswith(','):
                                current_imports += ','
                            
                            new_imports = f"{before}{current_imports}\n        {info['component']}{after}"
                            content = content.replace(imports_match.group(0), new_imports)
                            modified = True
            
            if modified:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                fixes_applied += 1
                print(f"✅ Added missing components to: {file_path}")
                
        except Exception as e:
            continue
    
    print(f"Added missing TIP components to {fixes_applied} files")
    return fixes_applied

def fix_duplicate_tip_attachment_bar():
    """Remove duplicate TipAttachmentBarComponent imports"""
    print("🔧 Fixing duplicate TipAttachmentBarComponent imports...")
    
    pattern = "src/sm_client/app/components/**/*.component.ts"
    files = glob.glob(pattern, recursive=True)
    
    fixes_applied = 0
    for file_path in files:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # Check for duplicate TipAttachmentBarComponent imports
            tip_imports = re.findall(r'^import.*?TipAttachmentBarComponent.*?;$', content, re.MULTILINE)
            
            if len(tip_imports) > 1:
                # Keep only the first import, remove duplicates
                for i in range(1, len(tip_imports)):
                    content = content.replace(tip_imports[i], '')
                
                # Clean up extra empty lines
                content = re.sub(r'\n\s*\n\s*\n', '\n\n', content)
                
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                fixes_applied += 1
                print(f"✅ Removed duplicate imports from: {file_path}")
                
        except Exception as e:
            continue
    
    print(f"Fixed duplicate imports in {fixes_applied} files")
    return fixes_applied

def main():
    print("🔧 FIXING BUNDLE GENERATION ERRORS")
    print("=" * 50)
    
    # Fix wrong import paths
    path_fixes = fix_wrong_import_paths()
    
    # Add missing TIP components 
    component_fixes = add_missing_tip_components()
    
    # Fix duplicate imports
    duplicate_fixes = fix_duplicate_tip_attachment_bar()
    
    total_fixes = path_fixes + component_fixes + duplicate_fixes
    print(f"\n✅ Bundle generation fixes completed!")
    print(f"Total files modified: {total_fixes}")

if __name__ == "__main__":
    main()