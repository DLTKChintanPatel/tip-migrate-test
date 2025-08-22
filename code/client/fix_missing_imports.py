#!/usr/bin/env python3
"""
Critical Import Fixes for Angular 20 Upgrade
Fixes multiple missing import errors identified in build output
"""

import os
import re
import glob

def fix_imports_in_file(file_path):
    """Fix missing imports in a single component file"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Fix 1: TipLanguageOptionsModule -> LanguageOptionsModule
        if 'TipLanguageOptionsModule' in content and 'LanguageOptionsModule' not in content:
            # Add import at top
            if "import { LanguageOptionsModule } from" not in content:
                # Find relative path to languageOptions module
                relative_path = get_relative_path(file_path, 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module')
                import_line = f"import {{ LanguageOptionsModule }} from '{relative_path}';\n"
                
                # Add import after other imports
                content = add_import_line(content, import_line)
            
            # Replace TipLanguageOptionsModule with LanguageOptionsModule in imports array
            content = content.replace('TipLanguageOptionsModule', 'LanguageOptionsModule')
        
        # Fix 2: TipAttachmentBarModule
        if 'TipAttachmentBarModule' in content and 'TipAttachmentBarModule }' not in content:
            # Add import at top
            if "import { TipAttachmentBarModule } from" not in content:
                relative_path = get_relative_path(file_path, 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module')
                import_line = f"import {{ TipAttachmentBarModule }} from '{relative_path}';\n"
                content = add_import_line(content, import_line)
        
        # Fix 3: Missing DevExtreme radio group
        if 'dx-radio-group' in content and 'DxRadioGroupModule' not in content:
            # Add import at top
            if "DxRadioGroupModule" not in content:
                # Check if there's already a devextreme-angular import to extend
                if "from 'devextreme-angular'" in content:
                    # Add DxRadioGroupModule to existing import
                    content = re.sub(
                        r'import\s*{\s*([^}]+)\s*}\s*from\s*[\'"]devextreme-angular[\'"]',
                        lambda m: f"import {{ {m.group(1).strip()}, DxRadioGroupModule }} from 'devextreme-angular'",
                        content
                    )
                else:
                    # Add new import
                    import_line = "import { DxRadioGroupModule } from 'devextreme-angular';\n"
                    content = add_import_line(content, import_line)
            
            # Add to imports array if not present
            if 'DxRadioGroupModule' not in get_imports_array(content):
                content = add_to_imports_array(content, 'DxRadioGroupModule')
        
        # Fix 4: Missing TIP code maintenance components
        tip_components = {
            'tip-code-maintenance': ('TipCodeMaintenanceModule', 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module'),
            'tip-code-maintenance-tabs': ('TipCodeMaintenanceTabsModule', 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module'),
            'tip-code-maintenance-header-button-row': ('TipCodeMaintenanceHeaderButtonRowModule', 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module'),
            'tip-code-maintenance-form-view': ('TipCodeMaintenanceFormViewModule', 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module'),
            'tip-code-maintenance-list': ('TipCodeMaintenanceListModule', 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module'),
            'tip-code-maintenance-query': ('TipCodeMaintenanceQueryModule', 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module'),
            'tip-code-maintenance-query-button-row': ('TipCodeMaintenanceQueryButtonRowModule', 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module'),
            'tip-login-id-find-form': ('TipLoginIdFindFormModule', 'src/sm_client/app/components/tipBasicComponents/tip-login-id-find-form/tip-login-id-find-form.module'),
            'tip-date-field': ('TipDateFieldModule', 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module')
        }
        
        # Get template content to check for component usage
        template_content = ""
        template_path = file_path.replace('.component.ts', '.html')
        if os.path.exists(template_path):
            with open(template_path, 'r', encoding='utf-8') as f:
                template_content = f.read()
        
        for selector, (module_name, module_path) in tip_components.items():
            if selector in template_content and module_name not in content:
                # Add import
                relative_path = get_relative_path(file_path, module_path)
                import_line = f"import {{ {module_name} }} from '{relative_path}';\n"
                content = add_import_line(content, import_line)
                
                # Add to imports array
                content = add_to_imports_array(content, module_name)
        
        # Save if changed
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"✅ Fixed imports in: {file_path}")
            return True
        
        return False
        
    except Exception as e:
        print(f"❌ Error fixing {file_path}: {e}")
        return False

def get_relative_path(from_file, to_module_path):
    """Calculate relative import path"""
    from_dir = os.path.dirname(from_file)
    to_path = os.path.join(os.path.dirname(from_file).split('src/sm_client/app')[0], to_module_path)
    
    # Count directory levels up
    from_parts = from_dir.replace('\\', '/').split('/')
    to_parts = to_path.replace('\\', '/').split('/')
    
    # Find common prefix
    common_len = 0
    for i in range(min(len(from_parts), len(to_parts))):
        if from_parts[i] == to_parts[i]:
            common_len += 1
        else:
            break
    
    # Calculate relative path
    up_levels = len(from_parts) - common_len
    down_path = '/'.join(to_parts[common_len:])
    
    if up_levels == 0:
        return './' + down_path
    else:
        return '../' * up_levels + down_path

def add_import_line(content, import_line):
    """Add import line after existing imports"""
    lines = content.split('\n')
    import_index = -1
    
    # Find last import line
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
    
    # Fallback: add at beginning
    return import_line + content

def get_imports_array(content):
    """Extract the imports array from @Component decorator"""
    match = re.search(r'imports:\s*\[(.*?)\]', content, re.DOTALL)
    if match:
        return match.group(1)
    return ""

def add_to_imports_array(content, module_name):
    """Add module to imports array if not already present"""
    imports_match = re.search(r'(imports:\s*\[)(.*?)(\])', content, re.DOTALL)
    if imports_match:
        imports_content = imports_match.group(2).strip()
        if module_name not in imports_content:
            if imports_content.strip():
                # Add comma and new module
                new_imports = f"{imports_content.rstrip()},\n        {module_name}"
            else:
                # First import
                new_imports = f"\n        {module_name}"
            
            content = content.replace(imports_match.group(0), 
                                    f"{imports_match.group(1)}{new_imports}\n    {imports_match.group(3)}")
    
    return content

def main():
    """Main execution function"""
    print("🔧 Starting Critical Import Fixes...")
    
    # Find all component files with known issues
    component_files = []
    
    # Get all .component.ts files
    for root, dirs, files in os.walk('src/sm_client/app/components'):
        for file in files:
            if file.endswith('.component.ts'):
                component_files.append(os.path.join(root, file))
    
    print(f"📁 Found {len(component_files)} component files to check")
    
    fixed_count = 0
    for file_path in component_files:
        if fix_imports_in_file(file_path):
            fixed_count += 1
    
    print(f"\n🎆 IMPORT FIXES COMPLETE!")
    print(f"✅ Fixed {fixed_count} component files")
    print(f"📊 Processed {len(component_files)} total files")

if __name__ == "__main__":
    main()