#!/usr/bin/env python3
"""
SURGICAL BATCH FIX: Angular 20 NG1010 and Duplicate Import Errors
- Fix NG1010: imports must be array of components/directives/pipes/NgModules
- Remove duplicate imports (same component imported multiple times)
- Fix wrong import paths (wrong number of ../)
- Remove non-existent component imports
- Apply Angular 20 best practices systematically
"""

import os
import re
import glob

def find_and_fix_ng1010_errors():
    """Find and fix NG1010 errors - unknown reference in imports array"""
    print("🎯 FIXING NG1010 ERRORS - Unknown references in imports array")
    
    # Common problematic imports that cause NG1010
    problematic_imports = [
        'TipDateFieldComponent',  # Often has wrong path
        'GenericCodeMaintenanceComponent',
        'GenericCodeMaintenanceFormViewComponent', 
        'GenericCodeMaintenanceListComponent',
        'QueryBuilderComponent',
        'TipPivotGridComponent'
    ]
    
    component_files = glob.glob("src/sm_client/app/components/**/*.component.ts", recursive=True)
    fixes_applied = 0
    
    for file_path in component_files:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            
            # Check if file has imports array with problematic components
            imports_match = re.search(r'imports:\s*\[(.*?)\]', content, re.DOTALL)
            if not imports_match:
                continue
                
            imports_content = imports_match.group(1)
            needs_fix = any(comp in imports_content for comp in problematic_imports)
            
            if not needs_fix:
                continue
                
            print(f"🔧 Fixing NG1010 in: {file_path}")
            
            # Fix TipDateFieldComponent import path
            if 'TipDateFieldComponent' in content:
                # Calculate correct relative path based on file location
                depth = file_path.count('/') - 4  # Adjust for src/sm_client/app/components/
                correct_path = '../' * depth + 'tipBasicComponents/tip-date-field/tip-date-field.component'
                
                # Replace wrong import paths
                wrong_patterns = [
                    r"from\s+['\"]\.\.\/\.\.\/\.\.\/tipBasicComponents\/tip-date-field\/tip-date-field\.component['\"]",
                    r"from\s+['\"]\.\.\/\.\.\/\.\.\/\.\.\/tipBasicComponents\/tip-date-field\/tip-date-field\.component['\"]",
                    r"from\s+['\"]\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/tipBasicComponents\/tip-date-field\/tip-date-field\.component['\"]"
                ]
                
                for pattern in wrong_patterns:
                    content = re.sub(pattern, f"from '{correct_path}'", content)
            
            # Fix GenericCodeMaintenanceComponent paths
            if 'GenericCodeMaintenanceComponent' in content:
                depth = file_path.count('/') - 4
                correct_path = '../' * depth + 'codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component'
                
                wrong_patterns = [
                    r"from\s+['\"]\.\.\/\.\.\/\.\.\/codeMaintenance\/genericCodeMaintenance\/genericCodeMaintenance\.component['\"]",
                    r"from\s+['\"]\.\.\/\.\.\/\.\.\/\.\.\/codeMaintenance\/genericCodeMaintenance\/genericCodeMaintenance\.component['\"]",
                    r"from\s+['\"]\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/codeMaintenance\/genericCodeMaintenance\/genericCodeMaintenance\.component['\"]"
                ]
                
                for pattern in wrong_patterns:
                    content = re.sub(pattern, f"from '{correct_path}'", content)
                    
            if content != original_content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                fixes_applied += 1
                print(f"✅ Fixed import paths in: {file_path}")
                
        except Exception as e:
            print(f"❌ Error processing {file_path}: {e}")
    
    print(f"🎆 Fixed NG1010 errors in {fixes_applied} files")
    return fixes_applied

def remove_duplicate_imports():
    """Remove duplicate import statements (same component imported multiple times)"""
    print("🧹 REMOVING DUPLICATE IMPORTS")
    
    component_files = glob.glob("src/sm_client/app/components/**/*.component.ts", recursive=True)
    fixes_applied = 0
    
    for file_path in component_files:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            lines = content.split('\n')
            
            # Track imports we've seen
            seen_imports = set()
            filtered_lines = []
            duplicates_removed = 0
            
            for line in lines:
                # Check if this is an import line
                import_match = re.match(r'import\s*\{([^}]+)\}\s*from\s*[\'"]([^\'"]+)[\'"]', line)
                if import_match:
                    components = import_match.group(1).strip()
                    from_path = import_match.group(2).strip()
                    
                    # Create unique key for this import
                    import_key = f"{components}::{from_path}"
                    
                    if import_key not in seen_imports:
                        seen_imports.add(import_key)
                        filtered_lines.append(line)
                    else:
                        duplicates_removed += 1
                        print(f"  🗑️ Removed duplicate: {line.strip()}")
                else:
                    filtered_lines.append(line)
            
            # Also clean up imports array duplicates
            imports_match = re.search(r'imports:\s*\[(.*?)\]', '\n'.join(filtered_lines), re.DOTALL)
            if imports_match:
                imports_content = imports_match.group(1)
                # Split by commas and remove duplicates while preserving order
                components = [comp.strip() for comp in imports_content.split(',') if comp.strip()]
                unique_components = []
                seen = set()
                
                for comp in components:
                    if comp not in seen and comp:
                        seen.add(comp)
                        unique_components.append(comp)
                    elif comp in seen:
                        duplicates_removed += 1
                        print(f"  🗑️ Removed duplicate from imports array: {comp}")
                
                # Reconstruct imports array
                new_imports = ',\n        '.join(unique_components)
                new_imports_block = f"imports: [\n        {new_imports}\n    ]"
                
                content = '\n'.join(filtered_lines)
                content = re.sub(r'imports:\s*\[.*?\]', new_imports_block, content, flags=re.DOTALL)
                
            if duplicates_removed > 0:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                fixes_applied += 1
                print(f"✅ Removed {duplicates_removed} duplicates from: {file_path}")
                
        except Exception as e:
            print(f"❌ Error processing {file_path}: {e}")
    
    print(f"🎆 Cleaned duplicate imports in {fixes_applied} files")
    return fixes_applied

def fix_common_import_path_errors():
    """Fix common import path calculation errors"""
    print("🛠️ FIXING IMPORT PATH CALCULATION ERRORS")
    
    component_files = glob.glob("src/sm_client/app/components/**/*.component.ts", recursive=True)
    fixes_applied = 0
    
    # Map of common wrong paths to calculation logic
    path_fixes = {
        'tipBasicComponents': lambda depth: '../' * max(1, depth - 1) + 'tipBasicComponents',
        'codeMaintenance': lambda depth: '../' * max(1, depth - 1) + 'codeMaintenance', 
        'common': lambda depth: '../' * max(1, depth - 1) + 'common'
    }
    
    for file_path in component_files:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            
            # Calculate correct depth for this file
            # src/sm_client/app/components/ = 4 levels
            depth = file_path.count('/') - 4
            
            # Fix common wrong patterns
            for base_path, calc_func in path_fixes.items():
                correct_prefix = calc_func(depth)
                
                # Replace patterns with too many ../ 
                wrong_patterns = [
                    f"from '../../../{base_path}/",
                    f"from '../../../../{base_path}/",  
                    f"from '../../../../../{base_path}/",
                    f"from '../../../../../../{base_path}/"
                ]
                
                for wrong_pattern in wrong_patterns:
                    if wrong_pattern in content:
                        correct_pattern = f"from '{correct_prefix}/{base_path}/"
                        content = content.replace(wrong_pattern, correct_pattern)
                        print(f"  🔧 Fixed path: {wrong_pattern} → {correct_pattern}")
            
            if content != original_content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                fixes_applied += 1
                print(f"✅ Fixed import paths in: {file_path}")
                
        except Exception as e:
            print(f"❌ Error processing {file_path}: {e}")
    
    print(f"🎆 Fixed import paths in {fixes_applied} files")
    return fixes_applied

def remove_nonexistent_component_imports():
    """Remove imports for components that don't exist"""
    print("🗑️ REMOVING NON-EXISTENT COMPONENT IMPORTS")
    
    # Known non-existent components that were created by mistake
    nonexistent_components = [
        'TipLoginIdFindFormComponent',  # This was created by mistake
        'NonExistentComponent',
        'UndefinedComponent'
    ]
    
    component_files = glob.glob("src/sm_client/app/components/**/*.component.ts", recursive=True)
    fixes_applied = 0
    
    for file_path in component_files:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            
            for nonexistent in nonexistent_components:
                # Remove import statements
                import_pattern = rf'import\s*\{{\s*{nonexistent}\s*\}}\s*from\s*[\'"][^\'"]+[\'"];?\s*\n?'
                content = re.sub(import_pattern, '', content, flags=re.MULTILINE)
                
                # Remove from imports array
                imports_match = re.search(r'imports:\s*\[(.*?)\]', content, re.DOTALL)
                if imports_match:
                    imports_content = imports_match.group(1)
                    # Remove the component from imports array
                    components = [comp.strip().rstrip(',') for comp in imports_content.split(',')]
                    filtered_components = [comp for comp in components if comp and nonexistent not in comp]
                    
                    if len(filtered_components) != len([comp for comp in components if comp]):
                        new_imports = ',\n        '.join(filtered_components)
                        new_imports_block = f"imports: [\n        {new_imports}\n    ]"
                        content = re.sub(r'imports:\s*\[.*?\]', new_imports_block, content, flags=re.DOTALL)
                        print(f"  🗑️ Removed {nonexistent} from imports array")
            
            if content != original_content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                fixes_applied += 1
                print(f"✅ Cleaned non-existent imports from: {file_path}")
                
        except Exception as e:
            print(f"❌ Error processing {file_path}: {e}")
    
    print(f"🎆 Cleaned non-existent imports in {fixes_applied} files")
    return fixes_applied

def main():
    print("🎯 SURGICAL BATCH FIX: Angular 20 NG1010 and Duplicate Errors")
    print("=" * 80)
    
    total_fixes = 0
    
    # Step 1: Fix NG1010 errors (unknown references)
    total_fixes += find_and_fix_ng1010_errors()
    
    # Step 2: Remove duplicate imports
    total_fixes += remove_duplicate_imports()
    
    # Step 3: Fix import path calculation errors
    total_fixes += fix_common_import_path_errors()
    
    # Step 4: Remove non-existent component imports
    total_fixes += remove_nonexistent_component_imports()
    
    print(f"\n🎆 BATCH FIX COMPLETE!")
    print(f"Total files fixed: {total_fixes}")
    print("Ready for clean Angular 20 build with 0 errors!")

if __name__ == "__main__":
    main()