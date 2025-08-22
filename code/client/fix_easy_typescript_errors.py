#!/usr/bin/env python3
"""
FIX EASY TYPESCRIPT ERRORS FIRST
Priority 1: TS2300 - Duplicate identifier (easiest)
Priority 2: TS2307 - Cannot find module (easy path fixes)
"""

import os
import re
import glob

def fix_all_duplicate_identifiers():
    """Fix TS2300 errors - duplicate identifiers (EASIEST)"""
    print("🎯 PRIORITY 1: FIXING TS2300 - Duplicate Identifiers (EASIEST)")
    
    component_files = glob.glob("src/sm_client/app/components/**/*.component.ts", recursive=True)
    fixes_applied = 0
    
    # Common duplicate components we've seen
    duplicate_components = [
        'GenericCodeMaintenanceComponent',
        'GenericCodeMaintenanceFormViewComponent', 
        'GenericCodeMaintenanceListComponent',
        'GenericCodeMaintenanceHeaderButtonRowComponent',
        'GenericCodeMaintenanceTabsComponent',
        'TipDateFieldComponent',
        'TipAttachmentBarComponent',
        'QueryBuilderComponent'
    ]
    
    for file_path in component_files:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            lines = content.split('\n')
            
            # Track what we've imported already
            seen_imports = {}
            filtered_lines = []
            removed_duplicates = 0
            
            for line in lines:
                is_duplicate = False
                
                # Check if this line imports any of our duplicate-prone components
                for component in duplicate_components:
                    if f'import' in line and component in line:
                        # Extract the from path
                        from_match = re.search(r'from\s*[\'"]([^\'"]+)[\'"]', line)
                        if from_match:
                            from_path = from_match.group(1)
                            import_key = f"{component}::{from_path}"
                            
                            if import_key in seen_imports:
                                # This is a duplicate
                                print(f"  🗑️ Removing duplicate {component} from {from_path}")
                                removed_duplicates += 1
                                is_duplicate = True
                                break
                            else:
                                seen_imports[import_key] = True
                
                if not is_duplicate:
                    filtered_lines.append(line)
            
            if removed_duplicates > 0:
                new_content = '\n'.join(filtered_lines)
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                fixes_applied += 1
                print(f"  ✅ Removed {removed_duplicates} duplicates from: {file_path}")
                
        except Exception as e:
            print(f"❌ Error processing {file_path}: {e}")
    
    print(f"🎆 Fixed duplicate identifiers in {fixes_applied} files")
    return fixes_applied

def fix_wrong_import_paths():
    """Fix TS2307 errors - wrong import paths (EASY)"""
    print("🎯 PRIORITY 2: FIXING TS2307 - Wrong Import Paths (EASY)")
    
    component_files = glob.glob("src/sm_client/app/components/**/*.component.ts", recursive=True)
    fixes_applied = 0
    
    # Common wrong path patterns we've seen
    wrong_patterns = [
        # tip-attachment-bar wrong paths
        {
            'wrong': "from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component'",
            'type': 'tipBasicComponents/tip-attachment-bar'
        },
        {
            'wrong': "from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component'", 
            'type': 'tipBasicComponents/tip-attachment-bar'
        },
        # tip-date-field wrong paths
        {
            'wrong': "from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component'",
            'type': 'tipBasicComponents/tip-date-field'
        },
        {
            'wrong': "from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component'",
            'type': 'tipBasicComponents/tip-date-field' 
        },
        # genericCodeMaintenance wrong paths
        {
            'wrong': "from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance",
            'type': 'codeMaintenance/genericCodeMaintenance'
        }
    ]
    
    for file_path in component_files:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            
            # Calculate correct depth for this file
            # Count directories from components/ folder
            path_parts = file_path.split('/')
            if 'components' in path_parts:
                components_index = path_parts.index('components')
                depth = len(path_parts) - components_index - 2  # -2 for components folder and filename
            else:
                depth = 3  # fallback
            
            changes_made = 0
            
            # Fix each wrong pattern
            for pattern in wrong_patterns:
                if pattern['wrong'] in content:
                    # Calculate correct path
                    if 'tipBasicComponents' in pattern['type']:
                        correct_prefix = '../' * max(1, depth - 1)
                        correct_path = f"from '{correct_prefix}tipBasicComponents"
                        if 'tip-attachment-bar' in pattern['type']:
                            correct_path += "/tip-attachment-bar/tip-attachment-bar.component'"
                        elif 'tip-date-field' in pattern['type']:
                            correct_path += "/tip-date-field/tip-date-field.component'"
                    elif 'codeMaintenance' in pattern['type']:
                        correct_prefix = '../' * max(1, depth - 1)
                        correct_path = f"from '{correct_prefix}codeMaintenance/genericCodeMaintenance"
                    else:
                        continue
                    
                    # Replace wrong path with correct path
                    content = content.replace(pattern['wrong'], correct_path)
                    changes_made += 1
                    print(f"  🔧 Fixed: {pattern['wrong']} → {correct_path}")
            
            if changes_made > 0:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                fixes_applied += 1
                print(f"  ✅ Fixed {changes_made} import paths in: {file_path}")
                
        except Exception as e:
            print(f"❌ Error processing {file_path}: {e}")
    
    print(f"🎆 Fixed wrong import paths in {fixes_applied} files")
    return fixes_applied

def quick_build_test():
    """Run a quick build test to see immediate results"""
    print("🏃 QUICK BUILD TEST - Checking for immediate TypeScript errors...")
    
    try:
        import subprocess
        result = subprocess.run(['npx', 'tsc', '--noEmit'], 
                              capture_output=True, text=True, timeout=60)
        
        if result.returncode == 0:
            print("✅ TypeScript compilation successful!")
            return True
        else:
            print("⚠️ TypeScript errors remain:")
            print(result.stdout[:1000])  # First 1000 chars
            return False
            
    except Exception as e:
        print(f"❌ Could not run TypeScript check: {e}")
        return False

def main():
    print("🎯 FIXING EASY TYPESCRIPT ERRORS FIRST")
    print("=" * 60)
    
    total_fixes = 0
    
    # Priority 1: Fix duplicate identifiers (EASIEST)
    total_fixes += fix_all_duplicate_identifiers()
    
    # Priority 2: Fix wrong import paths (EASY)  
    total_fixes += fix_wrong_import_paths()
    
    print(f"\n🎆 EASY TYPESCRIPT FIXES COMPLETE!")
    print(f"Total files fixed: {total_fixes}")
    
    # Quick TypeScript test
    print("\n" + "="*60)
    quick_build_test()

if __name__ == "__main__":
    main()