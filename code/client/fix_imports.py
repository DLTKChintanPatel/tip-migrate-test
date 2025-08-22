#!/usr/bin/env python3
"""
Fix common import issues in Angular 20 standalone components
Based on the build errors from previous session:
- router-outlet needs RouterModule  
- dx-load-panel needs DxLoadPanelModule
- tip-grid needs TipGridModule
- ngClass needs CommonModule
"""

import os
import re
from pathlib import Path

def add_import_to_component(file_path, import_statement, module_name):
    """Add import statement and module to component imports array"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Check if import already exists
        if import_statement.split()[1] in content:
            return False, "Import already exists"
            
        # Find imports section
        import_match = re.search(r'(import.*?;(?:\n|$))*', content, re.MULTILINE)
        if not import_match:
            return False, "No imports found"
            
        # Add import statement after last import
        last_import_end = import_match.end() - 1
        new_content = content[:last_import_end] + import_statement + '\n' + content[last_import_end:]
        
        # Find Component decorator and add to imports array
        component_match = re.search(r'@Component\s*\(\s*\{([^}]*imports\s*:\s*\[[^\]]*\])([^}]*)\}\s*\)', new_content, re.DOTALL)
        if component_match:
            imports_array = component_match.group(1)
            if module_name not in imports_array:
                # Add to imports array
                new_imports = imports_array.replace(']', f', {module_name}]')
                new_content = new_content.replace(imports_array, new_imports)
        else:
            # Component has no imports array, add one
            component_match = re.search(r'@Component\s*\(\s*\{([^}]*)\}\s*\)', new_content, re.DOTALL)
            if component_match:
                component_content = component_match.group(1)
                new_component_content = component_content.rstrip() + f',\n  imports: [{module_name}]'
                new_content = new_content.replace(component_content, new_component_content)
        
        # Write back to file
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
            
        return True, "Import added successfully"
        
    except Exception as e:
        return False, f"Error: {str(e)}"

def fix_router_outlet_components():
    """Fix components using router-outlet"""
    import_statement = "import { RouterModule } from '@angular/router';"
    module_name = "RouterModule"
    
    # Find components using router-outlet
    components = []
    for root, dirs, files in os.walk('src'):
        for file in files:
            if file.endswith('.html'):
                html_path = os.path.join(root, file)
                try:
                    with open(html_path, 'r', encoding='utf-8') as f:
                        content = f.read()
                    if '<router-outlet' in content:
                        # Find corresponding component file
                        component_path = html_path.replace('.html', '.component.ts')
                        if os.path.exists(component_path):
                            components.append(component_path)
                except:
                    continue
    
    print(f"Found {len(components)} components using router-outlet")
    fixed = 0
    for comp in components:
        success, msg = add_import_to_component(comp, import_statement, module_name)
        if success:
            fixed += 1
            print(f"✅ Fixed: {comp}")
        else:
            print(f"⚠️  Skipped: {comp} - {msg}")
    
    print(f"Fixed {fixed}/{len(components)} router-outlet components")

def fix_dx_load_panel_components():
    """Fix components using dx-load-panel"""
    import_statement = "import { DxLoadPanelModule } from 'devextreme-angular';"
    module_name = "DxLoadPanelModule"
    
    components = []
    for root, dirs, files in os.walk('src'):
        for file in files:
            if file.endswith('.html'):
                html_path = os.path.join(root, file)
                try:
                    with open(html_path, 'r', encoding='utf-8') as f:
                        content = f.read()
                    if '<dx-load-panel' in content:
                        component_path = html_path.replace('.html', '.component.ts')
                        if os.path.exists(component_path):
                            components.append(component_path)
                except:
                    continue
    
    print(f"Found {len(components)} components using dx-load-panel")
    fixed = 0
    for comp in components:
        success, msg = add_import_to_component(comp, import_statement, module_name)
        if success:
            fixed += 1
            print(f"✅ Fixed: {comp}")
        else:
            print(f"⚠️  Skipped: {comp} - {msg}")
    
    print(f"Fixed {fixed}/{len(components)} dx-load-panel components")

def fix_tip_grid_components():
    """Fix components using tip-grid"""  
    import_statement = "import { TipGridModule } from './components/tipBasicComponents/grid/grid.module';"
    module_name = "TipGridModule"
    
    components = []
    for root, dirs, files in os.walk('src'):
        for file in files:
            if file.endswith('.html'):
                html_path = os.path.join(root, file)
                try:
                    with open(html_path, 'r', encoding='utf-8') as f:
                        content = f.read()
                    if '<tip-grid' in content:
                        component_path = html_path.replace('.html', '.component.ts')
                        if os.path.exists(component_path):
                            components.append(component_path)
                except:
                    continue
    
    print(f"Found {len(components)} components using tip-grid")
    fixed = 0
    for comp in components:
        success, msg = add_import_to_component(comp, import_statement, module_name)
        if success:
            fixed += 1
            print(f"✅ Fixed: {comp}")
        else:
            print(f"⚠️  Skipped: {comp} - {msg}")
    
    print(f"Fixed {fixed}/{len(components)} tip-grid components")

def fix_common_module_components():
    """Fix components using ngClass, ngIf, etc"""
    import_statement = "import { CommonModule } from '@angular/common';"
    module_name = "CommonModule"
    
    components = []
    common_directives = ['ngClass', 'ngIf', 'ngFor', 'ngSwitch']
    
    for root, dirs, files in os.walk('src'):
        for file in files:
            if file.endswith('.html'):
                html_path = os.path.join(root, file)
                try:
                    with open(html_path, 'r', encoding='utf-8') as f:
                        content = f.read()
                    if any(directive in content for directive in common_directives):
                        component_path = html_path.replace('.html', '.component.ts')
                        if os.path.exists(component_path):
                            components.append(component_path)
                except:
                    continue
    
    print(f"Found {len(components)} components using CommonModule directives")
    fixed = 0
    for comp in components:
        success, msg = add_import_to_component(comp, import_statement, module_name)
        if success:
            fixed += 1
            print(f"✅ Fixed: {comp}")
        else:
            print(f"⚠️  Skipped: {comp} - {msg}")
    
    print(f"Fixed {fixed}/{len(components)} CommonModule components")

if __name__ == "__main__":
    print("🔧 Fixing common import issues in Angular 20 standalone components...")
    print("=" * 80)
    
    fix_router_outlet_components()
    print()
    
    fix_dx_load_panel_components() 
    print()
    
    fix_tip_grid_components()
    print()
    
    fix_common_module_components()
    print()
    
    print("=" * 80)
    print("🎯 Import fixes complete! Run build to verify.")