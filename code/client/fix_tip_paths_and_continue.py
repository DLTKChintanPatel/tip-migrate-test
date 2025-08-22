#!/usr/bin/env python3
"""
Fix the overly deep import paths and continue with more TIP component fixes.
"""

import os
import re
import glob

def fix_overly_deep_paths():
    """Fix paths with too many ../ segments"""
    components_path = "src/sm_client/app/components"
    pattern = os.path.join(components_path, "**", "*.component.ts")
    component_files = glob.glob(pattern, recursive=True)
    
    fixes_made = 0
    
    for file_path in component_files:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # Fix overly deep paths for TipAttachmentBarComponent
            bad_pattern = r"import\s*{[^}]*TipAttachmentBarComponent[^}]*}\s*from\s*['\"]([^'\"]*../../../../../../../../tipBasicComponents[^'\"]*)['\"]"
            good_replacement = r"import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component'"
            
            if re.search(bad_pattern, content):
                content = re.sub(bad_pattern, good_replacement, content)
                
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                
                print(f"✅ Fixed overly deep path in: {file_path}")
                fixes_made += 1
        
        except Exception as e:
            print(f"❌ Error fixing {file_path}: {e}")
    
    return fixes_made

def continue_tip_fixes():
    """Continue with the remaining TIP component fixes using correct paths"""
    components_path = "src/sm_client/app/components"
    fixes_needed = []
    
    # Get all HTML template files
    pattern = os.path.join(components_path, "**", "*.html")
    template_files = glob.glob(pattern, recursive=True)
    
    count = 0
    for html_file in template_files:
        if count >= 30:  # Process 30 more files
            break
            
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
            
            # Check for tip-attachment-bar usage
            if re.search(r'<tip-attachment-bar[^>]*[/>]', template_content, re.IGNORECASE):
                # Check if imports array exists
                imports_match = re.search(r'imports:\s*\[(.*?)\]', component_content, re.DOTALL)
                if imports_match:
                    imports_content = imports_match.group(1)
                    
                    # Check if TipAttachmentBarComponent is missing
                    if 'TipAttachmentBarComponent' not in imports_content:
                        fixes_needed.append({
                            'file': component_file,
                            'component': 'TipAttachmentBarComponent',
                            'element': 'tip-attachment-bar'
                        })
                        count += 1
            
            # Check for tip-date-field usage
            if re.search(r'<tip-date-field[^>]*[/>]', template_content, re.IGNORECASE):
                imports_match = re.search(r'imports:\s*\[(.*?)\]', component_content, re.DOTALL)
                if imports_match:
                    imports_content = imports_match.group(1)
                    
                    if 'TipDateFieldComponent' not in imports_content:
                        fixes_needed.append({
                            'file': component_file,
                            'component': 'TipDateFieldComponent', 
                            'element': 'tip-date-field'
                        })
                        count += 1
        
        except Exception as e:
            continue
    
    return fixes_needed

def apply_tip_fixes(fixes):
    """Apply the TIP component fixes with correct paths"""
    for fix in fixes:
        file_path = fix['file']
        component = fix['component']
        
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # Calculate correct relative path
            # Most components are 3-4 levels deep from components root
            depth = file_path.count('/') - file_path.count('src/sm_client/app/components/')
            if depth <= 2:
                prefix = "../../../"
            elif depth == 3:
                prefix = "../../../../"
            else:
                prefix = "../../../../../"
            
            # Add import statement
            if component == 'TipAttachmentBarComponent':
                import_line = f"import {{ {component} }} from '{prefix}tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';"
            else:  # TipDateFieldComponent
                import_line = f"import {{ {component} }} from '{prefix}tipBasicComponents/tip-date-field/tip-date-field.component';"
            
            # Add to imports array
            imports_match = re.search(r'(imports:\s*\[)(.*?)(\])', content, re.DOTALL)
            if imports_match:
                before = imports_match.group(1)
                current_imports = imports_match.group(2).strip()
                after = imports_match.group(3)
                
                # Add the component to imports array
                if current_imports and not current_imports.endswith(','):
                    current_imports += ','
                
                new_imports = f"{before}{current_imports}\n        {component}{after}"
                content = content.replace(imports_match.group(0), new_imports)
                
                # Add import statement at the top
                import_lines = re.findall(r'^import.*?;$', content, re.MULTILINE)
                if import_lines:
                    last_import = import_lines[-1]
                    content = content.replace(last_import, last_import + '\n' + import_line)
                
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                
                print(f"✅ Fixed: {file_path} - added {component}")
                return True
        
        except Exception as e:
            print(f"❌ Error fixing {file_path}: {e}")
            return False
    
    return False

def main():
    print("🔧 FIXING TIP COMPONENT PATHS AND CONTINUING FIXES")
    print("="*60)
    
    # Step 1: Fix overly deep paths
    print("Step 1: Fixing overly deep import paths...")
    path_fixes = fix_overly_deep_paths()
    print(f"Fixed {path_fixes} overly deep paths\n")
    
    # Step 2: Continue with more TIP fixes
    print("Step 2: Finding more components needing TIP fixes...")
    fixes_needed = continue_tip_fixes()
    print(f"Found {len(fixes_needed)} more components needing fixes\n")
    
    if fixes_needed:
        print("Step 3: Applying fixes...")
        success_count = 0
        for fix in fixes_needed:
            if apply_tip_fixes([fix]):  # Pass as single-item list
                success_count += 1
        
        print(f"\n✅ Successfully fixed {success_count}/{len(fixes_needed)} components")
    else:
        print("✅ No additional TIP component fixes needed!")

if __name__ == "__main__":
    main()