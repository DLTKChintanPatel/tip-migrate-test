#!/usr/bin/env python3
"""
Angular 20 Duplicate Import Emergency Fix
Cleans up the duplicate import mess created by the research script
"""

import os
import re

def fix_duplicate_imports(file_path):
    """Remove duplicate imports and fix wrong module paths"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        lines = content.split('\n')
        
        # Track what we've seen
        seen_imports = {}  # component_name -> best_import_line
        cleaned_lines = []
        changes_made = 0
        
        for line in lines:
            # Check for import lines
            import_match = re.match(r'import\s*{\s*([^}]+)\s*}\s*from\s*[\'"]([^\'"]+)[\'"];?', line.strip())
            
            if import_match:
                component_names = [name.strip() for name in import_match.group(1).split(',')]
                from_path = import_match.group(2).strip()
                
                # Skip imports from non-existent module paths
                if any(bad_path in from_path for bad_path in [
                    'tipCodeMaintenance.module',
                    'tipCodeMaintenanceTabs.module', 
                    'tipCodeMaintenanceHeaderButtonRow.module',
                    'tipCodeMaintenanceFormView.module',
                    'tipCodeMaintenanceList.module',
                    'tipCodeMaintenanceQuery.module',
                    'tipCodeMaintenanceQueryButtonRow.module'
                ]):
                    print(f"    🗑️ Removing import from non-existent module: {from_path}")
                    changes_made += 1
                    continue
                
                skip_line = False
                for component_name in component_names:
                    if component_name in seen_imports:
                        # We've seen this component before
                        existing_path = seen_imports[component_name]
                        
                        # Prefer actual component paths over module paths
                        if '.component' in from_path and '.module' in existing_path:
                            # This is better, replace the existing one
                            seen_imports[component_name] = from_path
                        elif '.component' in existing_path and '.module' in from_path:
                            # Existing is better, skip this line
                            skip_line = True
                            break
                        else:
                            # Duplicate, skip this line
                            skip_line = True
                            break
                    else:
                        # First time seeing this component
                        seen_imports[component_name] = from_path
                
                if skip_line:
                    print(f"    🗑️ Removing duplicate import: {component_names} from {from_path}")
                    changes_made += 1
                    continue
            
            cleaned_lines.append(line)
        
        if changes_made > 0:
            # Write cleaned content back
            clean_content = '\n'.join(cleaned_lines)
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(clean_content)
            print(f"  ✅ Fixed {changes_made} import issues in {os.path.basename(file_path)}")
            return True
        
        return False
        
    except Exception as e:
        print(f"❌ Error cleaning {file_path}: {e}")
        return False

def main():
    """Main execution - Clean up duplicate import mess"""
    print("🚑 EMERGENCY DUPLICATE IMPORT CLEANUP")
    print("Fixing the duplicate import mess created by research script")
    
    # Target files with the specific errors we saw
    target_patterns = [
        'src/sm_client/app/components/accessControl/acAdministration/acGeneral/loggedInUsers/**/*.component.ts',
        'src/sm_client/app/components/accessControl/acAdministration/acGeneral/massDocReassignment/**/*.component.ts'
    ]
    
    # Also find any files with the problematic import patterns
    problem_files = []
    for root, dirs, files in os.walk('src/sm_client/app/components'):
        for file in files:
            if file.endswith('.component.ts'):
                file_path = os.path.join(root, file)
                try:
                    with open(file_path, 'r', encoding='utf-8') as f:
                        content = f.read()
                    
                    # Check if file has problematic imports
                    if any(pattern in content for pattern in [
                        'tipCodeMaintenance.module',
                        'Duplicate identifier',
                        'GenericCodeMaintenanceComponent\' from \'../../../../codeMaintenance',
                        'GenericCodeMaintenanceComponent\' from \'../../../../../codeMaintenance'
                    ]):
                        problem_files.append(file_path)
                except:
                    continue
    
    print(f"📁 Found {len(problem_files)} files with duplicate import issues")
    
    fixed_count = 0
    for file_path in problem_files:
        if os.path.exists(file_path):
            print(f"🔧 Processing: {os.path.basename(file_path)}")
            if fix_duplicate_imports(file_path):
                fixed_count += 1
    
    print(f"\n🎆 EMERGENCY CLEANUP COMPLETE!")
    print(f"✅ Fixed {fixed_count} files with duplicate import issues")

if __name__ == "__main__":
    main()