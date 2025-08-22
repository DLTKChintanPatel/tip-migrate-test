#!/usr/bin/env python3
"""
Fix missing imports in standalone components for Angular 20
Based on the specific NG8002 and NG8001 errors from npm start
"""

import os
import re
from pathlib import Path

# Mapping of missing elements/properties to required imports
IMPORT_MAPPINGS = {
    # Forms
    'ngModel': {'import': 'FormsModule', 'from': '@angular/forms'},
    
    # Router
    'routerLink': {'import': 'RouterModule', 'from': '@angular/router'},
    'router-outlet': {'import': 'RouterModule', 'from': '@angular/router'},
    
    # Common directives
    'ngClass': {'import': 'CommonModule', 'from': '@angular/common'},
    'ngIf': {'import': 'CommonModule', 'from': '@angular/common'},
    'ngFor': {'import': 'CommonModule', 'from': '@angular/common'},
    
    # DevExtreme
    'dx-check-box': {'import': 'DxCheckBoxModule', 'from': 'devextreme-angular'},
    'dx-html-editor': {'import': 'DxHtmlEditorModule', 'from': 'devextreme-angular'},
    'dx-load-panel': {'import': 'DxLoadPanelModule', 'from': 'devextreme-angular'},
    
    # Custom components
    'tip-grid': {'import': 'TipGridModule', 'from': 'src/sm_client/app/components/tipBasicComponents/grid/grid.module'},
    'tip-download-file': {'import': 'TipDownloadFileModule', 'from': 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module'},
}

def analyze_html_template(html_path):
    """Analyze HTML template and return required imports"""
    try:
        with open(html_path, 'r', encoding='utf-8') as f:
            content = f.read()
    except:
        return []
    
    required_imports = set()
    
    # Check for each pattern
    for pattern, import_info in IMPORT_MAPPINGS.items():
        if pattern.startswith('dx-') or pattern.startswith('tip-'):
            # Element check
            if f'<{pattern}' in content:
                required_imports.add((import_info['import'], import_info['from']))
        else:
            # Property/directive check
            if pattern in content:
                required_imports.add((import_info['import'], import_info['from']))
    
    return list(required_imports)

def fix_component_imports(component_path, required_imports):
    """Add missing imports to component file"""
    try:
        with open(component_path, 'r', encoding='utf-8') as f:
            content = f.read()
    except:
        return False, "Could not read file"
    
    # Check if @Component decorator exists
    component_match = re.search(r'@Component\s*\(\s*\{([^}]*)\}\s*\)', content, re.DOTALL)
    if not component_match:
        return False, "No @Component decorator found"
    
    # Add import statements
    import_statements = []
    import_names = []
    
    for import_name, from_path in required_imports:
        import_statement = f"import {{ {import_name} }} from '{from_path}';"
        if import_statement not in content:
            import_statements.append(import_statement)
            import_names.append(import_name)
    
    if not import_names:
        return False, "No new imports needed"
    
    # Find the last import line
    last_import_match = re.findall(r'^import.*?;$', content, re.MULTILINE)
    if not last_import_match:
        return False, "No import section found"
    
    last_import = last_import_match[-1]
    insert_pos = content.find(last_import) + len(last_import)
    
    # Insert new imports
    new_imports = '\n' + '\n'.join(import_statements)
    content = content[:insert_pos] + new_imports + content[insert_pos:]
    
    # Check if component has imports array
    component_content = component_match.group(1)
    if 'imports:' in component_content:
        # Add to existing imports array
        imports_match = re.search(r'imports\s*:\s*\[([^\]]*)\]', component_content, re.DOTALL)
        if imports_match:
            existing_imports = imports_match.group(1).strip()
            if existing_imports:
                new_imports_str = existing_imports + ',\n        ' + ',\n        '.join(import_names)
            else:
                new_imports_str = '\n        ' + ',\n        '.join(import_names) + '\n    '
            
            new_imports_array = f'imports: [{new_imports_str}]'
            content = content.replace(imports_match.group(0), new_imports_array)
    else:
        # Add imports array to component
        # Find the end of existing properties
        if component_content.strip().endswith(','):
            new_component_content = component_content + f'\n    imports: [\n        ' + ',\n        '.join(import_names) + '\n    ]'
        else:
            new_component_content = component_content.rstrip() + f',\n    imports: [\n        ' + ',\n        '.join(import_names) + '\n    ]'
        
        content = content.replace(component_content, new_component_content)
    
    # Write back
    try:
        with open(component_path, 'w', encoding='utf-8') as f:
            f.write(content)
        return True, f"Added {len(import_names)} imports: {', '.join(import_names)}"
    except Exception as e:
        return False, f"Error writing file: {str(e)}"

def fix_all_components():
    """Find and fix all components with import issues"""
    fixed_count = 0
    error_count = 0
    
    print("🔧 Fixing standalone component imports in Angular 20...")
    print("=" * 80)
    
    for root, dirs, files in os.walk('src'):
        for file in files:
            if file.endswith('.component.ts'):
                component_path = os.path.join(root, file)
                
                # Find corresponding HTML template
                html_path = component_path.replace('.component.ts', '.html')
                
                # Special case for different template names
                if not os.path.exists(html_path):
                    # Try different naming patterns
                    base_name = file.replace('.component.ts', '')
                    dir_path = os.path.dirname(component_path)
                    
                    possible_names = [
                        f"{base_name}.html",
                        f"{base_name.replace('Component', '')}.html",
                        f"{base_name.replace('component', '')}.html"
                    ]
                    
                    for possible_name in possible_names:
                        test_path = os.path.join(dir_path, possible_name)
                        if os.path.exists(test_path):
                            html_path = test_path
                            break
                
                if not os.path.exists(html_path):
                    continue
                
                # Analyze template for required imports
                required_imports = analyze_html_template(html_path)
                if not required_imports:
                    continue
                
                # Fix component imports
                success, message = fix_component_imports(component_path, required_imports)
                
                if success:
                    print(f"✅ Fixed: {component_path}")
                    print(f"   {message}")
                    fixed_count += 1
                else:
                    if "No new imports needed" not in message:
                        print(f"⚠️  Error: {component_path}")
                        print(f"   {message}")
                        error_count += 1
    
    print("=" * 80)
    print(f"🎯 Import fixes complete!")
    print(f"✅ Fixed: {fixed_count} components")
    print(f"⚠️  Errors: {error_count} components")
    print(f"🚀 Ready to test build!")

if __name__ == "__main__":
    fix_all_components()