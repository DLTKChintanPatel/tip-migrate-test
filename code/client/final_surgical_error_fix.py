#!/usr/bin/env python3
"""
FINAL SURGICAL ERROR FIX: Target the exact remaining build errors
1. Fix tip-date-field import in AcWorkDayList component
2. Fix tip-attachment-bar wrong import paths
3. Remove duplicate GenericCodeMaintenanceComponent imports
"""

import os
import re

def fix_ac_workday_list():
    """Fix tip-date-field import in AcWorkDayList component"""
    file_path = "src/sm_client/app/components/accessControl/acAdministration/acProductSetup/acWorkDay/acWorkDayList/acWorkDayList.component.ts"
    
    print(f"🎯 FIXING tip-date-field import in: {file_path}")
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Add TipDateFieldComponent import if missing
        if 'TipDateFieldComponent' not in content:
            print("  📦 Adding TipDateFieldComponent import...")
            # Find last import and add after it
            import_lines = re.findall(r'^import.*?;$', content, re.MULTILINE)
            if import_lines:
                last_import = import_lines[-1]
                tip_import = "import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';"
                content = content.replace(last_import, last_import + '\n' + tip_import)
        
        # Add TipDateFieldComponent to imports array
        component_match = re.search(r'(@Component\s*\(\s*\{.*?imports:\s*\[(.*?)\].*?\}\s*\))', content, re.DOTALL)
        if component_match:
            imports_content = component_match.group(2)
            if 'TipDateFieldComponent' not in imports_content:
                print("  📦 Adding TipDateFieldComponent to imports array...")
                # Add to imports array
                new_imports = imports_content.rstrip() + ',\n        TipDateFieldComponent'
                new_decorator = component_match.group(1).replace(imports_content, new_imports)
                content = content.replace(component_match.group(1), new_decorator)
        
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"✅ Fixed tip-date-field import in: {file_path}")
            return True
        else:
            print(f"ℹ️ No changes needed in: {file_path}")
            return False
            
    except Exception as e:
        print(f"❌ Error processing {file_path}: {e}")
        return False

def fix_tip_attachment_bar_paths():
    """Fix wrong tip-attachment-bar import paths"""
    print("🔧 FIXING tip-attachment-bar import paths")
    
    # Target the specific file mentioned in error
    file_path = "src/sm_client/app/components/accessControl/acAdministration/acProductSetup/globalProductParameters/globalProductParameters.component.ts"
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Fix wrong tip-attachment-bar import path
        wrong_pattern = "from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component'"
        correct_pattern = "from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component'"
        
        content = content.replace(wrong_pattern, correct_pattern)
        
        # Also fix any similar wrong patterns
        content = re.sub(
            r"from\s+['\"]\.\.\/\.\.\/\.\.\/tipBasicComponents\/tip-attachment-bar\/tip-attachment-bar\.component['\"]",
            "from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component'",
            content
        )
        
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"✅ Fixed tip-attachment-bar path in: {file_path}")
            return True
        else:
            print(f"ℹ️ No changes needed in: {file_path}")
            return False
            
    except Exception as e:
        print(f"❌ Error processing {file_path}: {e}")
        return False

def fix_duplicate_generic_code_maintenance():
    """Fix duplicate GenericCodeMaintenanceComponent imports"""
    file_path = "src/sm_client/app/components/accessControl/acAdministration/acProductSetup/globalProductParameters/globalProductParameters.component.ts"
    
    print(f"🧹 FIXING duplicate GenericCodeMaintenanceComponent in: {file_path}")
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        lines = content.split('\n')
        
        # Track GenericCodeMaintenanceComponent imports
        seen_imports = set()
        filtered_lines = []
        removed_count = 0
        
        for line in lines:
            # Check for GenericCodeMaintenanceComponent import
            if 'import' in line and 'GenericCodeMaintenanceComponent' in line:
                import_match = re.search(r'from\s*[\'"]([^\'"]+)[\'"]', line)
                if import_match:
                    from_path = import_match.group(1)
                    import_key = f"GenericCodeMaintenanceComponent::{from_path}"
                    
                    if import_key not in seen_imports:
                        seen_imports.add(import_key)
                        filtered_lines.append(line)
                    else:
                        removed_count += 1
                        print(f"  🗑️ Removed duplicate: {line.strip()}")
                else:
                    filtered_lines.append(line)
            else:
                filtered_lines.append(line)
        
        if removed_count > 0:
            new_content = '\n'.join(filtered_lines)
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print(f"✅ Removed {removed_count} duplicate GenericCodeMaintenanceComponent imports")
            return True
        else:
            print(f"ℹ️ No duplicates found in: {file_path}")
            return False
            
    except Exception as e:
        print(f"❌ Error processing {file_path}: {e}")
        return False

def verify_tip_date_field_component():
    """Verify TipDateFieldComponent actually exists"""
    print("🔍 VERIFYING TipDateFieldComponent existence...")
    
    component_path = "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component.ts"
    
    if os.path.exists(component_path):
        print(f"✅ TipDateFieldComponent exists at: {component_path}")
        
        # Check if it exports properly
        try:
            with open(component_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            if 'export class TipDateFieldComponent' in content:
                print("✅ TipDateFieldComponent is properly exported")
                return True
            else:
                print("⚠️ TipDateFieldComponent export may have issues")
                return False
                
        except Exception as e:
            print(f"❌ Error reading component: {e}")
            return False
    else:
        print(f"❌ TipDateFieldComponent NOT found at: {component_path}")
        return False

def main():
    print("🎯 FINAL SURGICAL ERROR FIX")
    print("=" * 60)
    
    fixes_applied = 0
    
    # Step 1: Verify tip-date-field component exists
    if not verify_tip_date_field_component():
        print("⚠️ TipDateFieldComponent issues detected - may need alternative approach")
    
    # Step 2: Fix tip-date-field import in AcWorkDayList
    if fix_ac_workday_list():
        fixes_applied += 1
    
    # Step 3: Fix tip-attachment-bar wrong paths
    if fix_tip_attachment_bar_paths():
        fixes_applied += 1
    
    # Step 4: Fix duplicate GenericCodeMaintenanceComponent
    if fix_duplicate_generic_code_maintenance():
        fixes_applied += 1
    
    print(f"\n🎆 FINAL SURGICAL FIXES COMPLETE!")
    print(f"Files fixed: {fixes_applied}")
    print("Ready for final build test!")

if __name__ == "__main__":
    main()