#!/usr/bin/env python3
"""
Angular 20 Import Fixes - Proper Research-Based Solution
Fixes import issues using Angular 20 best practices for standalone components
"""

import os
import re

def fix_component_imports(file_path):
    """Fix imports in a single component using Angular 20 best practices"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Fix 1: Replace TipLanguageOptionsModule with LanguageOptionsModule
        if 'TipLanguageOptionsModule' in content:
            print(f"  🔧 Fixing TipLanguageOptionsModule in {file_path}")
            # Add correct import
            if "import { LanguageOptionsModule } from" not in content:
                relative_path = get_relative_path(file_path, 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module')
                import_line = f"import {{ LanguageOptionsModule }} from '{relative_path}';\n"
                content = add_import_line(content, import_line)
            
            # Replace in imports array
            content = content.replace('TipLanguageOptionsModule', 'LanguageOptionsModule')
        
        # Fix 2: Replace fictional TIP code maintenance modules with actual component imports
        tip_component_mappings = {
            'TipCodeMaintenanceModule': ('GenericCodeMaintenanceComponent', 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component'),
            'TipCodeMaintenanceTabsModule': ('GenericCodeMaintenanceTabsComponent', 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component'),
            'TipCodeMaintenanceHeaderButtonRowModule': ('GenericCodeMaintenanceHeaderButtonRowComponent', 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component'),
            'TipCodeMaintenanceFormViewModule': ('GenericCodeMaintenanceFormViewComponent', 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component'),
            'TipCodeMaintenanceListModule': ('GenericCodeMaintenanceListComponent', 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component'),
            'TipCodeMaintenanceQueryModule': ('GenericCodeMaintenanceQueryComponent', 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component'),
            'TipCodeMaintenanceQueryButtonRowModule': ('GenericCodeMaintenanceQueryButtonRowComponent', 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component')
        }
        
        for old_module, (component_name, component_path) in tip_component_mappings.items():
            if old_module in content:
                print(f"  🔧 Replacing {old_module} with {component_name}")
                # Add correct import
                if f"import {{ {component_name} }}" not in content:
                    relative_path = get_relative_path(file_path, component_path)
                    import_line = f"import {{ {component_name} }} from '{relative_path}';\n"
                    content = add_import_line(content, import_line)
                
                # Replace in imports array
                content = content.replace(old_module, component_name)
        
        # Fix 3: Add missing DevExtreme imports properly
        if 'dx-radio-group' in get_template_content(file_path) and 'DxRadioGroupModule' not in content:
            print(f"  🔧 Adding DxRadioGroupModule for dx-radio-group")
            if "from 'devextreme-angular'" in content:
                # Add to existing devextreme import
                content = re.sub(
                    r'import\s*{\s*([^}]+)\s*}\s*from\s*[\'"]devextreme-angular[\'"]',
                    lambda m: f"import {{ {m.group(1).strip()}, DxRadioGroupModule }} from 'devextreme-angular'",
                    content
                )
            else:
                # Add new import
                import_line = "import { DxRadioGroupModule } from 'devextreme-angular';\n"
                content = add_import_line(content, import_line)
            
            # Add to imports array
            content = add_to_imports_array(content, 'DxRadioGroupModule')
        
        # Save if changed
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return True
        
        return False
        
    except Exception as e:
        print(f"❌ Error fixing {file_path}: {e}")
        return False

def get_template_content(component_path):
    """Get template content for a component"""
    template_path = component_path.replace('.component.ts', '.html')
    if os.path.exists(template_path):
        with open(template_path, 'r', encoding='utf-8') as f:
            return f.read()
    return ""

def get_relative_path(from_file, to_module_path):
    """Calculate relative import path"""
    from_dir = os.path.dirname(from_file)
    
    # Calculate path from component to the target module
    from_parts = from_dir.replace('\\', '/').split('/')
    to_parts = to_module_path.replace('\\', '/').split('/')
    
    # Find app directory index
    app_index = -1
    for i, part in enumerate(from_parts):
        if part == 'app':
            app_index = i
            break
    
    if app_index == -1:
        return to_module_path
    
    # Build relative path from src/sm_client/app
    from_app_parts = from_parts[app_index+1:]  # parts after 'app'
    to_app_parts = to_parts
    
    if to_app_parts[0] == 'src':
        to_app_parts = to_app_parts[3:]  # Remove 'src/sm_client/app'
    
    # Calculate relative path
    up_levels = len(from_app_parts)
    if up_levels == 0:
        return './' + '/'.join(to_app_parts)
    else:
        return '../' * up_levels + '/'.join(to_app_parts)

def add_import_line(content, import_line):
    """Add import line after existing imports"""
    lines = content.split('\n')
    
    # Find last import line
    import_index = -1
    for i, line in enumerate(lines):
        if line.strip().startswith('import ') and 'from ' in line:
            import_index = i
    
    if import_index >= 0:
        lines.insert(import_index + 1, import_line.rstrip())
        return '\n'.join(lines)
    else:
        # Add at top after 'use strict'
        for i, line in enumerate(lines):
            if "'use strict'" in line:
                lines.insert(i + 1, import_line.rstrip())
                return '\n'.join(lines)
    
    # Fallback
    return import_line + content

def add_to_imports_array(content, module_name):
    """Add module to imports array"""
    imports_match = re.search(r'(imports:\s*\[)(.*?)(\])', content, re.DOTALL)
    if imports_match:
        imports_content = imports_match.group(2).strip()
        if module_name not in imports_content:
            if imports_content.strip():
                new_imports = f"{imports_content.rstrip()},\n        {module_name}"
            else:
                new_imports = f"\n        {module_name}"
            
            content = content.replace(imports_match.group(0), 
                                    f"{imports_match.group(1)}{new_imports}\n    {imports_match.group(3)}")
    
    return content

def main():
    """Main execution - Target only files with known errors"""
    print("🔬 ANGULAR 20 RESEARCH-BASED FIXES")
    print("Applying proper standalone component import patterns")
    
    # Target only files with the specific errors we saw
    target_files = [
        'src/sm_client/app/components/accessControl/acAdministration/acGeneral/acSecurityGroup/itemMasterUiConfig/itemMasterUiConfig.component.ts',
        'src/sm_client/app/components/accessControl/acAdministration/acGeneral/loggedInUsers/loggedInUsers.component.ts',
        'src/sm_client/app/components/accessControl/acAdministration/acGeneral/loggedInUsers/loggedInUsersChart/loggedInUsersChart.component.ts',
        'src/sm_client/app/components/accessControl/acAdministration/acGeneral/loggedInUsers/loggedInUsersList/loggedInUsersList.component.ts',
    ]
    
    # Also find any other files with the problematic imports
    problem_patterns = ['TipLanguageOptionsModule', 'TipCodeMaintenanceModule', 'TipCodeMaintenanceTabs']
    
    for root, dirs, files in os.walk('src/sm_client/app/components'):
        for file in files:
            if file.endswith('.component.ts'):
                file_path = os.path.join(root, file)
                try:
                    with open(file_path, 'r', encoding='utf-8') as f:
                        content = f.read()
                    
                    # Check if file has any problematic imports
                    if any(pattern in content for pattern in problem_patterns):
                        target_files.append(file_path)
                except:
                    continue
    
    # Remove duplicates
    target_files = list(set(target_files))
    
    print(f"📁 Found {len(target_files)} files to fix")
    
    fixed_count = 0
    for file_path in target_files:
        if os.path.exists(file_path):
            print(f"🔧 Processing: {file_path}")
            if fix_component_imports(file_path):
                fixed_count += 1
    
    print(f"\n🎆 RESEARCH-BASED FIXES COMPLETE!")
    print(f"✅ Fixed {fixed_count} files using proper Angular 20 patterns")

if __name__ == "__main__":
    main()