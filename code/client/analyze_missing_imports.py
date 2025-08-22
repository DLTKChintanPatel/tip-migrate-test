#!/usr/bin/env python3
"""
Systematic analysis script to identify missing import statements in Angular components.
This script finds components that use modules in their imports array but lack corresponding import statements.
"""

import os
import re
import glob

def analyze_component_imports():
    """Analyze components for missing import statements"""
    components_path = "src/sm_client/app/components"
    issues_found = []
    
    # Common modules to check for
    modules_to_check = [
        'AngularSplitModule',
        'NgMultiSelectDropDownModule', 
        'DxHtmlEditorModule',
        'RouterModule',
        'FormsModule',
        'CommonModule',
        'GridModule'
    ]
    
    # Get all TypeScript component files
    pattern = os.path.join(components_path, "**", "*.component.ts")
    component_files = glob.glob(pattern, recursive=True)
    
    print(f"Analyzing {len(component_files)} component files...")
    
    for file_path in component_files:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # Find imports array content
            imports_match = re.search(r'imports:\s*\[(.*?)\]', content, re.DOTALL)
            if not imports_match:
                continue
                
            imports_content = imports_match.group(1)
            
            for module in modules_to_check:
                # Check if module is used in imports array
                if module in imports_content:
                    # Check if there's a corresponding import statement
                    import_pattern = rf'import\s*{{[^}}]*{re.escape(module)}[^}}]*}}\s*from'
                    if not re.search(import_pattern, content):
                        issues_found.append({
                            'file': file_path,
                            'module': module,
                            'type': 'missing_import_statement'
                        })
        
        except Exception as e:
            print(f"Error analyzing {file_path}: {e}")
    
    return issues_found

def main():
    print("🔍 SYSTEMATIC IMPORT ANALYSIS")
    print("="*50)
    
    issues = analyze_component_imports()
    
    if not issues:
        print("✅ No missing import statements found!")
        return
    
    print(f"❌ Found {len(issues)} missing import statements:")
    print()
    
    # Group by module type
    by_module = {}
    for issue in issues:
        module = issue['module']
        if module not in by_module:
            by_module[module] = []
        by_module[module].append(issue['file'])
    
    for module, files in by_module.items():
        print(f"📦 {module} ({len(files)} files):")
        for file in files[:5]:  # Show first 5
            print(f"   ❌ {file}")
        if len(files) > 5:
            print(f"   ... and {len(files) - 5} more")
        print()
    
    # Create fix script
    print("🔧 Creating fix script...")
    with open('fix_missing_imports.py', 'w') as f:
        f.write('#!/usr/bin/env python3\n')
        f.write('import os\nimport re\n\n')
        f.write('# Auto-generated script to fix missing import statements\n')
        f.write('fixes = [\n')
        
        for issue in issues:
            f.write(f"    {{'file': '{issue['file']}', 'module': '{issue['module']}'}},\n")
        
        f.write(']\n\n')
        f.write('''
# Module to import mapping
MODULE_IMPORTS = {
    'AngularSplitModule': 'from "angular-split"',
    'NgMultiSelectDropDownModule': 'from "ng-multiselect-dropdown"',
    'DxHtmlEditorModule': 'from "devextreme-angular"',
    'RouterModule': 'from "@angular/router"',
    'FormsModule': 'from "@angular/forms"',
    'CommonModule': 'from "@angular/common"',
    'GridModule': 'from "src/sm_client/app/components/tipBasicComponents/grid/grid.module"'
}

def fix_missing_import(file_path, module):
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        import_line = f"import {{ {module} }} {MODULE_IMPORTS[module]};"
        
        # Find the last import line
        import_lines = re.findall(r'^import.*?;$', content, re.MULTILINE)
        if import_lines:
            last_import = import_lines[-1]
            content = content.replace(last_import, last_import + '\\n' + import_line)
            
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            
            print(f"✅ Fixed {file_path} - added {module} import")
        else:
            print(f"❌ Could not fix {file_path} - no import section found")
    
    except Exception as e:
        print(f"❌ Error fixing {file_path}: {e}")

for fix in fixes:
    fix_missing_import(fix['file'], fix['module'])
''')
    
    print("✅ Fix script created: fix_missing_imports.py")

if __name__ == "__main__":
    main()