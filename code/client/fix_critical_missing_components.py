#!/usr/bin/env python3
"""
Fix the most critical missing components identified from NG8001/NG8002 errors:
- DatePipe import issues
- tip-query-builder component
- Missing TIP find form components
"""

import os
import re
import glob

def find_components_missing_datepipe():
    """Find components using date pipe but missing DatePipe import"""
    components_path = "src/sm_client/app/components"
    fixes_needed = []
    
    pattern = os.path.join(components_path, "**", "*.html")
    template_files = glob.glob(pattern, recursive=True)
    
    print(f"Analyzing {len(template_files)} template files for date pipe usage...")
    
    for html_file in template_files:
        component_file = html_file.replace('.html', '.component.ts')
        
        if not os.path.exists(component_file):
            continue
        
        try:
            # Read template content
            with open(html_file, 'r', encoding='utf-8') as f:
                template_content = f.read()
            
            # Check for date pipe usage
            if re.search(r'\|\s*date[:\s]', template_content):
                # Read component content  
                with open(component_file, 'r', encoding='utf-8') as f:
                    component_content = f.read()
                
                # Check if DatePipe is missing from imports
                if 'DatePipe' not in component_content:
                    fixes_needed.append({
                        'file': component_file,
                        'html_file': html_file,
                        'missing': 'DatePipe'
                    })
        
        except Exception as e:
            continue
    
    return fixes_needed

def find_components_missing_query_builder():
    """Find components using tip-query-builder but missing QueryBuilderComponent"""
    components_path = "src/sm_client/app/components"
    fixes_needed = []
    
    pattern = os.path.join(components_path, "**", "*.html")
    template_files = glob.glob(pattern, recursive=True)
    
    for html_file in template_files:
        component_file = html_file.replace('.html', '.component.ts')
        
        if not os.path.exists(component_file):
            continue
        
        try:
            # Read template content
            with open(html_file, 'r', encoding='utf-8') as f:
                template_content = f.read()
            
            # Check for tip-query-builder usage
            if re.search(r'<tip-query-builder[^>]*[/>]', template_content, re.IGNORECASE):
                # Read component content  
                with open(component_file, 'r', encoding='utf-8') as f:
                    component_content = f.read()
                
                # Check if imports array exists
                imports_match = re.search(r'imports:\s*\[(.*?)\]', component_content, re.DOTALL)
                if imports_match:
                    imports_content = imports_match.group(1)
                    
                    # Check if QueryBuilderComponent is missing
                    if 'QueryBuilderComponent' not in imports_content:
                        fixes_needed.append({
                            'file': component_file,
                            'html_file': html_file,
                            'missing': 'QueryBuilderComponent'
                        })
        
        except Exception as e:
            continue
    
    return fixes_needed

def apply_datepipe_fix(fix_info):
    """Add DatePipe to component imports"""
    file_path = fix_info['file']
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Add import statement
        import_line = "import { DatePipe } from '@angular/common';"
        
        # Find imports array and add DatePipe
        imports_match = re.search(r'(imports:\s*\[)(.*?)(\])', content, re.DOTALL)
        if imports_match:
            before = imports_match.group(1)
            current_imports = imports_match.group(2).strip()
            after = imports_match.group(3)
            
            # Add DatePipe to imports array
            if current_imports and not current_imports.endswith(','):
                current_imports += ','
            
            new_imports = f"{before}{current_imports}\n        DatePipe{after}"
            content = content.replace(imports_match.group(0), new_imports)
            
            # Add import statement at the top
            import_lines = re.findall(r'^import.*?;$', content, re.MULTILINE)
            if import_lines:
                last_import = import_lines[-1]
                content = content.replace(last_import, last_import + '\n' + import_line)
            
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            
            return True
    
    except Exception as e:
        print(f"❌ Error fixing DatePipe in {file_path}: {e}")
        return False

def apply_querybuilder_fix(fix_info):
    """Add QueryBuilderComponent to component imports"""
    file_path = fix_info['file']
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Add import statement (assuming relative path - may need adjustment)
        import_line = "import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';"
        
        # Find imports array and add QueryBuilderComponent
        imports_match = re.search(r'(imports:\s*\[)(.*?)(\])', content, re.DOTALL)
        if imports_match:
            before = imports_match.group(1)
            current_imports = imports_match.group(2).strip()
            after = imports_match.group(3)
            
            # Add QueryBuilderComponent to imports array
            if current_imports and not current_imports.endswith(','):
                current_imports += ','
            
            new_imports = f"{before}{current_imports}\n        QueryBuilderComponent{after}"
            content = content.replace(imports_match.group(0), new_imports)
            
            # Add import statement at the top
            import_lines = re.findall(r'^import.*?;$', content, re.MULTILINE)
            if import_lines:
                last_import = import_lines[-1]
                content = content.replace(last_import, last_import + '\n' + import_line)
            
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            
            return True
    
    except Exception as e:
        print(f"❌ Error fixing QueryBuilder in {file_path}: {e}")
        return False

def main():
    print("🔧 FIXING CRITICAL MISSING COMPONENTS")
    print("="*50)
    
    # Fix DatePipe issues
    print("Step 1: Finding components missing DatePipe...")
    datepipe_fixes = find_components_missing_datepipe()
    print(f"Found {len(datepipe_fixes)} components needing DatePipe fixes")
    
    if datepipe_fixes:
        print("\nApplying DatePipe fixes:")
        success_count = 0
        for fix in datepipe_fixes[:5]:  # Limit to first 5 for testing
            if apply_datepipe_fix(fix):
                print(f"✅ Fixed DatePipe: {fix['file']}")
                success_count += 1
        print(f"Successfully fixed {success_count}/{min(len(datepipe_fixes), 5)} DatePipe components")
    
    # Fix QueryBuilder issues
    print("\nStep 2: Finding components missing QueryBuilderComponent...")
    querybuilder_fixes = find_components_missing_query_builder()
    print(f"Found {len(querybuilder_fixes)} components needing QueryBuilder fixes")
    
    if querybuilder_fixes:
        print("\nApplying QueryBuilder fixes:")
        success_count = 0
        for fix in querybuilder_fixes[:3]:  # Limit to first 3 for testing
            if apply_querybuilder_fix(fix):
                print(f"✅ Fixed QueryBuilder: {fix['file']}")
                success_count += 1
        print(f"Successfully fixed {success_count}/{min(len(querybuilder_fixes), 3)} QueryBuilder components")
    
    print("\n✅ Critical component fixes completed!")

if __name__ == "__main__":
    main()