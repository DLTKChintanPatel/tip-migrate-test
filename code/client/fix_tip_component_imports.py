#!/usr/bin/env python3
"""
Fix components that use tip-attachment-bar and tip-date-field elements
but are missing the standalone component imports.
"""

import os
import re
import glob

def find_components_needing_tip_imports():
    """Find components that use tip elements but missing imports"""
    components_path = "src/sm_client/app/components"
    fixes_needed = []
    
    # Map template elements to component imports
    element_map = {
        'tip-attachment-bar': 'TipAttachmentBarComponent',
        'tip-date-field': 'TipDateFieldComponent'
    }
    
    # Get all HTML template files
    pattern = os.path.join(components_path, "**", "*.html")
    template_files = glob.glob(pattern, recursive=True)
    
    print(f"Analyzing {len(template_files)} template files...")
    
    for html_file in template_files:
        # Get corresponding component file
        component_file = html_file.replace('.html', '.component.ts')
        
        if not os.path.exists(component_file):
            continue
        
        try:
            # Read template content
            with open(html_file, 'r', encoding='utf-8') as f:
                template_content = f.read()
            
            # Read component content  
            with open(component_file, 'r', encoding='utf-8') as f:
                component_content = f.read()
            
            # Check each element type
            for element, component_class in element_map.items():
                # Check if template uses the element
                element_pattern = rf'<{element}[^>]*[/>]'
                if re.search(element_pattern, template_content, re.IGNORECASE):
                    
                    # Check if component has imports array
                    imports_match = re.search(r'imports:\s*\[(.*?)\]', component_content, re.DOTALL)
                    if not imports_match:
                        continue
                    
                    imports_content = imports_match.group(1)
                    
                    # Check if component is missing from imports
                    if component_class not in imports_content:
                        fixes_needed.append({
                            'component_file': component_file,
                            'html_file': html_file,
                            'missing_component': component_class,
                            'element': element
                        })
        
        except Exception as e:
            print(f"Error analyzing {html_file}: {e}")
    
    return fixes_needed

def fix_component_import(fix_info):
    """Add the missing component import to a component file"""
    file_path = fix_info['component_file']
    component_class = fix_info['missing_component']
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Map component classes to import statements
        import_map = {
            'TipAttachmentBarComponent': "import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';",
            'TipDateFieldComponent': "import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';"
        }
        
        # Get the correct import path by calculating relative path
        # This is a simplified approach - may need adjustment for nested paths
        relative_parts = file_path.count('/') - file_path.count('src/sm_client/app/components/')
        if relative_parts >= 3:
            prefix = '../' * (relative_parts + 1)
        else:
            prefix = '../../../'
        
        if component_class == 'TipAttachmentBarComponent':
            import_line = f"import {{ {component_class} }} from '{prefix}tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';"
        else:  # TipDateFieldComponent
            import_line = f"import {{ {component_class} }} from '{prefix}tipBasicComponents/tip-date-field/tip-date-field.component';"
        
        # Find the imports array and add the component
        imports_match = re.search(r'(imports:\s*\[)(.*?)(\])', content, re.DOTALL)
        if imports_match:
            before = imports_match.group(1)
            current_imports = imports_match.group(2).strip()
            after = imports_match.group(3)
            
            # Add the component to imports array
            if current_imports and not current_imports.endswith(','):
                current_imports += ','
            
            new_imports = f"{before}{current_imports}\n        {component_class}{after}"
            content = content.replace(imports_match.group(0), new_imports)
            
            # Add import statement at the top
            # Find the last import line
            import_lines = re.findall(r'^import.*?;$', content, re.MULTILINE)
            if import_lines:
                last_import = import_lines[-1]
                content = content.replace(last_import, last_import + '\n' + import_line)
            
            # Write back the file
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            
            return True
        else:
            print(f"❌ Could not find imports array in {file_path}")
            return False
    
    except Exception as e:
        print(f"❌ Error fixing {file_path}: {e}")
        return False

def main():
    print("🔧 FIXING TIP COMPONENT IMPORTS")
    print("="*50)
    
    fixes_needed = find_components_needing_tip_imports()
    
    if not fixes_needed:
        print("✅ No tip component import fixes needed!")
        return
    
    print(f"Found {len(fixes_needed)} components needing fixes:")
    
    # Group by component type
    by_component = {}
    for fix in fixes_needed:
        comp = fix['missing_component']
        if comp not in by_component:
            by_component[comp] = []
        by_component[comp].append(fix)
    
    for component, fixes in by_component.items():
        print(f"\n📦 {component} ({len(fixes)} components):")
        
        success_count = 0
        for fix in fixes[:10]:  # Limit to first 10 for testing
            if fix_component_import(fix):
                print(f"   ✅ Fixed: {fix['component_file']}")
                success_count += 1
            else:
                print(f"   ❌ Failed: {fix['component_file']}")
        
        if len(fixes) > 10:
            print(f"   ... and {len(fixes) - 10} more (run script again to process)")
        
        print(f"   Successfully fixed {success_count}/{min(len(fixes), 10)} files")

if __name__ == "__main__":
    main()