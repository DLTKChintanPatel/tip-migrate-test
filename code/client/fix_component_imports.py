#!/usr/bin/env python3
"""
Comprehensive Angular 20 Component Import Fix Script
Systematically fixes thousands of NG8001 and NG8002 errors from verbose build analysis
"""

import os
import re
import glob
from typing import Dict, List, Set

# Component to Module mapping based on verbose build errors
COMPONENT_MODULE_MAP = {
    # Core Angular modules
    'router-outlet': ['RouterModule'],
    'routerLink': ['RouterModule'],
    'routerLinkActive': ['RouterModule'],
    
    # Form modules
    'ngModel': ['FormsModule'],
    'ngForm': ['FormsModule'],
    'ngSubmit': ['FormsModule'],
    
    # Common modules
    'ngClass': ['CommonModule'],
    'ngStyle': ['CommonModule'],
    'ngIf': ['CommonModule'],
    'ngFor': ['CommonModule'],
    'ngSwitch': ['CommonModule'],
    'ngSwitchCase': ['CommonModule'],
    'ngSwitchDefault': ['CommonModule'],
    
    # DevExtreme components
    'dx-load-panel': ['DxLoadPanelModule'],
    'dx-data-grid': ['DxDataGridModule'],
    'dx-button': ['DxButtonModule'],
    'dx-text-box': ['DxTextBoxModule'],
    'dx-check-box': ['DxCheckBoxModule'],
    'dx-date-box': ['DxDateBoxModule'],
    'dx-select-box': ['DxSelectBoxModule'],
    'dx-lookup': ['DxLookupModule'],
    'dx-popup': ['DxPopupModule'],
    'dx-scroll-view': ['DxScrollViewModule'],
    'dx-template': ['DxTemplateModule'],
    
    # Third party components
    'ng-multiselect-dropdown': ['NgMultiSelectDropDownModule'],
    
    # TIP custom components (from error analysis)
    'tip-grid': ['TipGridModule'],
    'tip-language-options': ['TipLanguageOptionsModule'],
    'tip-reassignee-find-form': ['ReassigneeFindFormComponent'],
    'tip-disposition-code-find-form': ['DispositionCodeFindFormComponent'],
    'download-module-type-settings': ['DownloadModuleTypeSettingsComponent'],
    'change-language': ['ChangeLanguageComponent'],
    'tip-download-file': ['TipDownloadFileModule'],
    'tip-attachment-bar': ['TipAttachmentBarModule'],
    'tip-info-drilldown': ['TipInfoDrilldownModule'],
    'app-shell': ['RouterModule'],
    'app-state': ['RouterModule'],
}

# Import source mapping
IMPORT_SOURCE_MAP = {
    'RouterModule': '@angular/router',
    'FormsModule': '@angular/forms',
    'ReactiveFormsModule': '@angular/forms',
    'CommonModule': '@angular/common',
    'HttpClientModule': '@angular/common/http',
    'NgMultiSelectDropDownModule': 'ng-multiselect-dropdown',
    
    # DevExtreme imports
    'DxLoadPanelModule': 'devextreme-angular/ui/load-panel',
    'DxDataGridModule': 'devextreme-angular/ui/data-grid',
    'DxButtonModule': 'devextreme-angular/ui/button',
    'DxTextBoxModule': 'devextreme-angular/ui/text-box',
    'DxCheckBoxModule': 'devextreme-angular/ui/check-box',
    'DxDateBoxModule': 'devextreme-angular/ui/date-box',
    'DxSelectBoxModule': 'devextreme-angular/ui/select-box',
    'DxLookupModule': 'devextreme-angular/ui/lookup',
    'DxPopupModule': 'devextreme-angular/ui/popup',
    'DxScrollViewModule': 'devextreme-angular/ui/scroll-view',
    'DxTemplateModule': 'devextreme-angular/core/template',
    
    # Local component imports (will be relative paths)
    'TipGridModule': './tipBasicComponents/grid/grid.module',
    'ReassigneeFindFormComponent': './common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component',
    'DispositionCodeFindFormComponent': './common/findFormAngular/dispositionCodeFindForm/dispositionCodeFindForm.component',
    'DownloadModuleTypeSettingsComponent': './downloadModuleTypeSettings/downloadModuleTypeSettings.component',
    'ChangeLanguageComponent': './common/html/admin/userpref/changeLanguage.component',
}

def find_typescript_files():
    """Find all TypeScript component files"""
    pattern = "src/**/*.component.ts"
    files = []
    for file_path in glob.glob(pattern, recursive=True):
        files.append(file_path)
    return files

def analyze_template_usage(content: str, file_path: str) -> Set[str]:
    """Analyze template content for component/directive usage"""
    used_components = set()
    
    # Find HTML templates (inline templates)
    template_match = re.search(r'template:\s*`([^`]+)`', content, re.DOTALL)
    if template_match:
        template_content = template_match.group(1)
    else:
        # Find templateUrl referenced files
        template_url_match = re.search(r'templateUrl:\s*[\'"]([^\'"]+)[\'"]', content)
        if template_url_match:
            template_file = template_url_match.group(1)
            # Resolve relative path
            component_dir = os.path.dirname(file_path)
            template_path = os.path.join(component_dir, template_file)
            
            try:
                with open(template_path, 'r', encoding='utf-8') as f:
                    template_content = f.read()
            except FileNotFoundError:
                return used_components
        else:
            return used_components
    
    # Find all HTML tags
    tags = re.findall(r'<([a-zA-Z][a-zA-Z0-9-]*)', template_content)
    used_components.update(tags)
    
    # Find Angular directives
    directives = re.findall(r'\[(ngModel|ngClass|ngStyle|routerLink|routerLinkActive|ngIf|ngFor)\]', template_content)
    used_components.update(directives)
    
    # Find structural directives
    struct_directives = re.findall(r'\*([a-zA-Z][a-zA-Z0-9]*)', template_content)
    used_components.update(struct_directives)
    
    return used_components

def get_current_imports(content: str) -> Dict[str, str]:
    """Extract current imports from the file"""
    imports = {}
    import_pattern = r'import\s+\{([^}]+)\}\s+from\s+[\'"]([^\'"]+)[\'"];?'
    matches = re.findall(import_pattern, content)
    
    for match in matches:
        import_items = [item.strip() for item in match[0].split(',')]
        source = match[1]
        for item in import_items:
            imports[item] = source
    
    return imports

def get_component_imports_array(content: str) -> List[str]:
    """Extract imports array from @Component decorator"""
    imports_pattern = r'imports:\s*\[(.*?)\]'
    match = re.search(imports_pattern, content, re.DOTALL)
    if match:
        imports_content = match.group(1)
        # Split by comma and clean up
        imports = [imp.strip() for imp in imports_content.split(',') if imp.strip()]
        return imports
    return []

def calculate_required_modules(used_components: Set[str]) -> Set[str]:
    """Calculate required modules based on used components"""
    required_modules = set()
    for component in used_components:
        if component in COMPONENT_MODULE_MAP:
            required_modules.update(COMPONENT_MODULE_MAP[component])
    return required_modules

def update_component_file(file_path: str) -> bool:
    """Update a single component file with missing imports"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Skip if not a standalone component
        if 'imports:' not in content:
            return False
            
        # Analyze what components/directives are used
        used_components = analyze_template_usage(content, file_path)
        if not used_components:
            return False
            
        # Calculate required modules
        required_modules = calculate_required_modules(used_components)
        if not required_modules:
            return False
        
        # Get current imports
        current_imports = get_current_imports(content)
        current_component_imports = get_component_imports_array(content)
        
        # Determine what needs to be added
        modules_to_add = []
        imports_to_add = {}
        
        for module in required_modules:
            if module not in current_component_imports:
                modules_to_add.append(module)
                if module not in current_imports and module in IMPORT_SOURCE_MAP:
                    imports_to_add[module] = IMPORT_SOURCE_MAP[module]
        
        if not modules_to_add:
            return False
            
        modified_content = content
        
        # Add import statements
        for module, source in imports_to_add.items():
            import_statement = f"import {{ {module} }} from '{source}';"
            
            # Find the last import statement to insert after
            last_import_match = None
            for match in re.finditer(r'import\s+.*?;', modified_content):
                last_import_match = match
            
            if last_import_match:
                insert_pos = last_import_match.end()
                modified_content = (modified_content[:insert_pos] + 
                                  f"\n{import_statement}" + 
                                  modified_content[insert_pos:])
        
        # Update imports array in @Component decorator
        imports_pattern = r'(imports:\s*\[)(.*?)(\])'
        match = re.search(imports_pattern, modified_content, re.DOTALL)
        if match:
            current_imports_content = match.group(2).strip()
            if current_imports_content:
                new_imports = current_imports_content + ',\n        ' + ',\n        '.join(modules_to_add)
            else:
                new_imports = '\n        ' + ',\n        '.join(modules_to_add) + '\n    '
            
            modified_content = re.sub(
                imports_pattern, 
                f'{match.group(1)}{new_imports}{match.group(3)}',
                modified_content,
                flags=re.DOTALL
            )
        
        # Write back if changed
        if modified_content != content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(modified_content)
            return True
            
    except Exception as e:
        print(f"Error processing {file_path}: {e}")
        return False
    
    return False

def main():
    """Main execution function"""
    print("🔧 Starting comprehensive Angular 20 component import fixes...")
    
    # Find all component files
    component_files = find_typescript_files()
    print(f"📁 Found {len(component_files)} component files")
    
    # Process each file
    modified_count = 0
    for file_path in component_files:
        if update_component_file(file_path):
            modified_count += 1
            print(f"✅ Fixed imports in: {file_path}")
    
    print(f"\n🎉 COMPLETE: Fixed imports in {modified_count} component files!")
    print("🔍 Critical fixes applied:")
    print("  • RouterModule for router-outlet/routerLink")
    print("  • FormsModule for ngModel/forms")
    print("  • CommonModule for ngClass/ngIf/ngFor")
    print("  • DevExtreme modules for dx-components")
    print("  • Custom TIP components")
    print("  • Third-party component modules")

if __name__ == "__main__":
    main()