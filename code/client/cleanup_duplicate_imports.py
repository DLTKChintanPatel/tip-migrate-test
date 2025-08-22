#!/usr/bin/env python3
"""
Angular 20 Duplicate Import Cleanup
Removes duplicate imports created by the research-based fix script
"""

import os
import re

def cleanup_duplicate_imports(file_path):
    """Remove duplicate imports from a single component file"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        lines = content.split('\n')
        
        # Track imports we've seen
        seen_imports = set()
        clean_lines = []
        removed_duplicates = 0
        
        for line in lines:
            # Check if this is an import line
            import_match = re.match(r'import\s*{\s*([^}]+)\s*}\s*from\s*[\'"]([^\'"]+)[\'"]', line.strip())
            
            if import_match:
                imports_part = import_match.group(1).strip()
                from_part = import_match.group(2).strip()
                
                # Create a unique key for this import
                import_key = f"{imports_part}::{from_part}"
                
                if import_key in seen_imports:
                    # Skip this duplicate import
                    print(f"    🗑️ Removing duplicate: {imports_part} from '{from_part}'")
                    removed_duplicates += 1
                    continue
                else:
                    seen_imports.add(import_key)
            
            clean_lines.append(line)
        
        if removed_duplicates > 0:
            # Write cleaned content back
            clean_content = '\n'.join(clean_lines)
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(clean_content)
            print(f"  ✅ Cleaned {removed_duplicates} duplicate imports from {file_path}")
            return True
        
        return False
        
    except Exception as e:
        print(f"❌ Error cleaning {file_path}: {e}")
        return False

def main():
    """Main execution - Clean up duplicate imports"""
    print("🧹 DUPLICATE IMPORT CLEANUP")
    print("Removing duplicate imports created by research-based fixes")
    
    # Find all component files
    component_files = []
    for root, dirs, files in os.walk('src/sm_client/app/components'):
        for file in files:
            if file.endswith('.component.ts'):
                component_files.append(os.path.join(root, file))
    
    print(f"📁 Found {len(component_files)} component files to clean")
    
    cleaned_count = 0
    for file_path in component_files:
        if os.path.exists(file_path):
            if cleanup_duplicate_imports(file_path):
                cleaned_count += 1
    
    print(f"\n🎆 CLEANUP COMPLETE!")
    print(f"✅ Cleaned {cleaned_count} files with duplicate imports")
    print(f"📊 Processed {len(component_files)} total files")

if __name__ == "__main__":
    main()