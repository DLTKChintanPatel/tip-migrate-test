#!/usr/bin/env python3
"""
Fix NG8002 errors following Angular 20 best practices:
- Convert components to standalone: true
- Import components directly (not modules)
- Add proper imports array with direct component references
"""

import os
import re
import glob

def find_ng8002_errors_from_build_log():
    """Map known NG8002 errors to their component fixes"""
    # Based on the errors we saw in the build output
    known_errors = [
        {
            'template_selector': 'generic-approval',
            'component_path': 'src/sm_client/app/components/workInstruction/workOrderApproval/workOrderApproval.component.ts',
            'import_component': 'GenericApprovalComponent',
            'import_path': 'src/sm_client/app/components/common/genericApproval/genericApproval.component'
        },
        # Add more as we discover them
    ]
    
    # Also check for common patterns that cause NG8002 errors
    common_missing_components = {
        'generic-approval': {
            'import': "import { GenericApprovalComponent } from 'src/sm_client/app/components/common/genericApproval/genericApproval.component';",
            'component': 'GenericApprovalComponent'
        },
        'tip-code-maintenance': {
            'import': "import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';",
            'component': 'GenericCodeMaintenanceComponent'  
        },
        'tip-code-maintenance-list': {
            'import': "import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';",
            'component': 'GenericCodeMaintenanceListComponent'
        },
        'tip-code-maintenance-form-view': {
            'import': "import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';",
            'component': 'GenericCodeMaintenanceFormViewComponent'
        },
        'tip-code-maintenance-header-button-row': {
            'import': "import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';",
            'component': 'GenericCodeMaintenanceHeaderButtonRowComponent'
        },
        'tip-code-maintenance-tabs': {
            'import': "import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';",
            'component': 'GenericCodeMaintenanceTabsComponent'
        },
        'tip-pivot-grid': {
            'import': "import { TipPivotGridComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';",
            'component': 'TipPivotGridComponent'
        },
        'tip-query-builder': {
            'import': "import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';",
            'component': 'QueryBuilderComponent'
        },
        'tip-tree-list': {
            'import': "import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';",
            'component': 'TipTreeListComponent'
        }
    }
    
    return common_missing_components

def fix_component_with_angular20_patterns(file_path, missing_selectors):
    """Apply Angular 20 best practices to fix NG8002 errors"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        modified = False
        missing_components_map = find_ng8002_errors_from_build_log()
        
        # Check if component is already standalone
        has_standalone = 'standalone:' in content
        
        imports_to_add = []
        components_to_add = []
        
        # For each missing selector, add the proper import
        for selector in missing_selectors:
            if selector in missing_components_map:
                component_info = missing_components_map[selector]
                
                # Calculate correct relative path
                depth = file_path.count('/') - 6  # Adjust based on src/sm_client/app/components/
                relative_prefix = '../' * max(1, depth)
                
                # Fix import path based on component type
                if 'codeMaintenance' in component_info['import']:
                    import_path = f"{relative_prefix}codeMaintenance/genericCodeMaintenance"
                    if 'List' in component_info['component']:
                        import_path += "/genericCodeMaintenanceList/genericCodeMaintenanceList.component"
                    elif 'FormView' in component_info['component']:
                        import_path += "/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component" 
                    elif 'HeaderButtonRow' in component_info['component']:
                        import_path += "/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component"
                    elif 'Tabs' in component_info['component']:
                        import_path += "/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component"
                    else:
                        import_path += "/genericCodeMaintenance.component"
                elif 'tipBasicComponents' in component_info['import']:
                    import_path = f"{relative_prefix}tipBasicComponents"
                    if 'pivot-grid' in selector:
                        import_path += "/tip-pivot-grid/tip-pivot-grid.component"
                    elif 'query-builder' in selector:
                        import_path += "/query-builder/query-builder.component"
                    elif 'tree-list' in selector:
                        import_path += "/tip-tree-list/tip-tree-list.component"
                elif 'common' in component_info['import']:
                    import_path = f"{relative_prefix}common"
                    if 'genericApproval' in component_info['import']:
                        import_path += "/genericApproval/genericApproval.component"
                else:
                    import_path = component_info['import'].split("'")[1]  # Extract path from import
                
                import_statement = f"import {{ {component_info['component']} }} from '{import_path}';"
                imports_to_add.append(import_statement)
                components_to_add.append(component_info['component'])
        
        if not imports_to_add:
            return False  # Nothing to fix
        
        # Add import statements
        import_lines = re.findall(r'^import.*?;$', content, re.MULTILINE)
        if import_lines:
            last_import = import_lines[-1]
            new_imports = '\n'.join(imports_to_add)
            content = content.replace(last_import, last_import + '\n' + new_imports)
            modified = True
        
        # Handle @Component decorator
        component_match = re.search(r'(@Component\({[^}]*})(\s*)\)', content, re.DOTALL)
        if component_match:
            component_decorator = component_match.group(1)
            
            if not has_standalone:
                # Add standalone: true and imports
                if 'templateUrl:' in component_decorator:
                    # Add after templateUrl
                    new_decorator = re.sub(
                        r'(templateUrl:\s*[\'"][^\'"]+[\'"])',
                        r'\1,\n    standalone: true,\n    imports: [\n        ' + ',\n        '.join(components_to_add) + '\n    ]',
                        component_decorator
                    )
                else:
                    # Add at end before closing brace
                    new_decorator = component_decorator.replace(
                        '})',
                        ',\n    standalone: true,\n    imports: [\n        ' + ',\n        '.join(components_to_add) + '\n    ]})'
                    )
                
                content = content.replace(component_match.group(0), new_decorator + ')')
                modified = True
            else:
                # Add to existing imports array
                imports_match = re.search(r'(imports:\s*\[)(.*?)(\])', component_decorator, re.DOTALL)
                if imports_match:
                    existing_imports = imports_match.group(2).strip()
                    if existing_imports:
                        new_imports_array = existing_imports.rstrip(',') + ',\n        ' + ',\n        '.join(components_to_add)
                    else:
                        new_imports_array = '\n        ' + ',\n        '.join(components_to_add) + '\n    '
                    
                    new_decorator = component_decorator.replace(
                        imports_match.group(0),
                        f"{imports_match.group(1)}{new_imports_array}{imports_match.group(3)}"
                    )
                    content = content.replace(component_decorator, new_decorator)
                    modified = True
        
        if modified:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return True
            
    except Exception as e:
        print(f"❌ Error processing {file_path}: {e}")
        return False
    
    return False

def scan_templates_for_missing_selectors():
    """Scan HTML templates to find components that might be missing imports"""
    print("🔍 Scanning templates for potentially missing component selectors...")
    
    missing_selectors_map = find_ng8002_errors_from_build_log()
    selector_patterns = list(missing_selectors_map.keys())
    
    components_needing_fixes = {}
    
    # Find all HTML template files
    template_pattern = "src/sm_client/app/components/**/*.html"
    template_files = glob.glob(template_pattern, recursive=True)
    
    for template_file in template_files:
        try:
            with open(template_file, 'r', encoding='utf-8') as f:
                template_content = f.read()
            
            # Find corresponding component file
            component_file = template_file.replace('.html', '.component.ts')
            if not os.path.exists(component_file):
                continue
            
            # Check for missing selectors
            found_selectors = []
            for selector in selector_patterns:
                if f'<{selector}' in template_content:
                    found_selectors.append(selector)
            
            if found_selectors:
                components_needing_fixes[component_file] = found_selectors
                
        except Exception as e:
            continue
    
    return components_needing_fixes

def main():
    print("🎯 FIXING NG8002 ERRORS WITH ANGULAR 20 BEST PRACTICES")
    print("=" * 70)
    
    # Scan templates to find components that need fixing
    components_needing_fixes = scan_templates_for_missing_selectors()
    
    print(f"Found {len(components_needing_fixes)} components that may need fixes")
    
    fixes_applied = 0
    
    for component_file, missing_selectors in components_needing_fixes.items():
        print(f"🔧 Fixing {component_file} for selectors: {', '.join(missing_selectors)}")
        
        if fix_component_with_angular20_patterns(component_file, missing_selectors):
            fixes_applied += 1
            print(f"✅ Applied Angular 20 best practices to: {component_file}")
    
    print(f"\n🎆 Angular 20 NG8002 fixes completed!")
    print(f"Components updated with standalone patterns: {fixes_applied}")

if __name__ == "__main__":
    main()