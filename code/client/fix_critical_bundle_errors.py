#!/usr/bin/env python3
"""
Fix the specific critical errors preventing bundle generation:
- Missing TIP component imports (tip-pivot-grid, tip-query-builder, tip-code-maintenance-list, etc.)
- Wrong import paths causing TS2307 errors
- NG8001/NG8002 errors
"""

import os
import re
import glob

def find_and_fix_missing_tip_components():
    """Find and fix missing TIP component imports causing NG8001/NG8002 errors"""
    print("🔧 Fixing missing TIP component imports...")
    
    # Map of selectors to their import information
    tip_components = {
        'tip-pivot-grid': {
            'import': "import { TipPivotGridComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';",
            'component': 'TipPivotGridComponent'
        },
        'tip-query-builder': {
            'import': "import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';", 
            'component': 'QueryBuilderComponent'
        },
        'tip-code-maintenance-list': {
            'import': "import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';",
            'component': 'GenericCodeMaintenanceListComponent'
        },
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
        'tip-tree-list': {
            'import': "import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';",
            'component': 'TipTreeListComponent'
        },
        'tip-audit-trail': {
            'import': "import { TipAuditTrailComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-audit-trail/tip-audit-trail.component';",
            'component': 'TipAuditTrailComponent'
        },
        'tip-process-subscription': {
            'import': "import { TipProcessSubscriptionComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-process-subscription/tip-process-subscription.component';",
            'component': 'TipProcessSubscriptionComponent'
        }
    }
    
    # Find all component files
    pattern = "src/sm_client/app/components/**/*.component.ts"
    files = glob.glob(pattern, recursive=True)
    
    fixes_applied = 0
    
    for file_path in files:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # Get template file path
            template_match = re.search(r"templateUrl:\s*['\"]([^'\"]+)['\"]", content)
            if not template_match:
                continue
                
            template_path = template_match.group(1)
            if template_path.startswith('./'):
                template_file = os.path.join(os.path.dirname(file_path), template_path[2:])
            else:
                template_file = os.path.join(os.path.dirname(file_path), template_path)
            
            if not os.path.exists(template_file):
                continue
                
            # Read template content
            with open(template_file, 'r', encoding='utf-8') as tf:
                template_content = tf.read()
            
            modified = False
            
            for selector, info in tip_components.items():
                # Check if template uses this component
                if f'<{selector}' in template_content:
                    # Check if component is already imported
                    if info['component'] not in content:
                        # Calculate relative path based on component depth
                        depth = file_path.count('/') - file_path.count('src/sm_client/app/components/')
                        if 'codeMaintenance' in info['import']:
                            relative_path = '../' * (depth - 1) + 'codeMaintenance/genericCodeMaintenance'
                            if 'genericCodeMaintenanceList' in info['import']:
                                relative_path += '/genericCodeMaintenanceList/genericCodeMaintenanceList.component'
                            elif 'genericCodeMaintenanceHeaderButtonRow' in info['import']:
                                relative_path += '/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component'
                            elif 'genericCodeMaintenanceTabs' in info['import']:
                                relative_path += '/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component'
                            else:
                                relative_path += '/genericCodeMaintenance.component'
                            import_line = f"import {{ {info['component']} }} from '{relative_path}';"
                        else:
                            relative_path = '../' * (depth - 1) + 'tipBasicComponents'
                            if 'tip-pivot-grid' in selector:
                                relative_path += '/tip-pivot-grid/tip-pivot-grid.component'
                            elif 'query-builder' in selector:
                                relative_path += '/query-builder/query-builder.component'
                            elif 'tip-tree-list' in selector:
                                relative_path += '/tip-tree-list/tip-tree-list.component'
                            elif 'tip-audit-trail' in selector:
                                relative_path += '/tip-audit-trail/tip-audit-trail.component'
                            elif 'tip-process-subscription' in selector:
                                relative_path += '/tip-process-subscription/tip-process-subscription.component'
                            import_line = f"import {{ {info['component']} }} from '{relative_path}';"
                        
                        # Add import statement
                        import_lines = re.findall(r'^import.*?;$', content, re.MULTILINE)
                        if import_lines:
                            last_import = import_lines[-1]
                            content = content.replace(last_import, last_import + '\n' + import_line)
                        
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
                print(f"✅ Added missing TIP components to: {file_path}")
                
        except Exception as e:
            print(f"❌ Error processing {file_path}: {e}")
            continue
    
    print(f"Added missing TIP components to {fixes_applied} files")
    return fixes_applied

def fix_wrong_import_paths():
    """Fix wrong import paths causing TS2307 errors"""
    print("🔧 Fixing wrong import paths causing TS2307 errors...")
    
    pattern = "src/sm_client/app/components/**/*.component.ts"
    files = glob.glob(pattern, recursive=True)
    
    fixes_applied = 0
    
    for file_path in files:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            modified = False
            
            # Fix common wrong path patterns
            wrong_patterns = [
                # Fix tip-date-field paths
                (r'from [\'"]\.\.\/\.\.\/tipBasicComponents\/tip-date-field\/tip-date-field\.component[\'"]', 
                 "from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component'"),
                (r'from [\'"]\.\.\/\.\.\/\.\.\/tipBasicComponents\/tip-date-field\/tip-date-field\.component[\'"]',
                 "from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component'"),
                (r'from [\'"]\.\.\/\.\.\/\.\.\/\.\.\/tipBasicComponents\/tip-date-field\/tip-date-field\.component[\'"]',
                 "from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component'"),
                # Fix tip-attachment-bar paths  
                (r'from [\'"]\.\.\/\.\.\/tipBasicComponents\/tip-attachment-bar\/tip-attachment-bar\.component[\'"]',
                 "from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component'"),
                (r'from [\'"]\.\.\/\.\.\/\.\.\/tipBasicComponents\/tip-attachment-bar\/tip-attachment-bar\.component[\'"]',
                 "from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component'"),
                (r'from [\'"]\.\.\/\.\.\/\.\.\/\.\.\/tipBasicComponents\/tip-attachment-bar\/tip-attachment-bar\.component[\'"]',
                 "from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component'"),
            ]
            
            for wrong_pattern, correct_replacement in wrong_patterns:
                if re.search(wrong_pattern, content):
                    content = re.sub(wrong_pattern, correct_replacement, content)
                    modified = True
            
            if modified:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                fixes_applied += 1
                print(f"✅ Fixed import paths in: {file_path}")
                
        except Exception as e:
            continue
    
    print(f"Fixed import paths in {fixes_applied} files")
    return fixes_applied

def main():
    print("🔧 FIXING CRITICAL BUNDLE GENERATION ERRORS")
    print("=" * 60)
    
    # Fix missing TIP component imports
    tip_fixes = find_and_fix_missing_tip_components()
    
    # Fix wrong import paths
    path_fixes = fix_wrong_import_paths()
    
    total_fixes = tip_fixes + path_fixes
    print(f"\n✅ Critical bundle error fixes completed!")
    print(f"Total files modified: {total_fixes}")

if __name__ == "__main__":
    main()