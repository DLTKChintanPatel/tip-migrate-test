#!/usr/bin/env python3
"""
SURGICAL FIX: Remove empty import statements

This script removes leftover empty import statements like:
- import {} from '../../tipCodeMaintenance/tipCodeMaintenance.module';
- import {} from '../../tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
"""

import os
import re
from pathlib import Path

def fix_empty_imports():
    """Remove empty import statements"""
    
    src_path = Path('src')
    if not src_path.exists():
        print("❌ Error: src directory not found")
        return
    
    files_modified = 0
    total_fixes = 0
    
    # Pattern to match empty import statements
    empty_import_pattern = r"import\s*\{\s*\}\s*from\s*['\"][^'\"]+['\"];\s*\n?"
    
    # Find all TypeScript files
    for ts_file in src_path.rglob('*.ts'):
        if ts_file.is_file():
            try:
                with open(ts_file, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                original_content = content
                
                # Remove empty import statements
                matches = re.findall(empty_import_pattern, content)
                if matches:
                    content = re.sub(empty_import_pattern, '', content)
                    files_modified += 1
                    total_fixes += len(matches)
                    print(f"  🗑️  Removed {len(matches)} empty import(s) from {ts_file}")
                
                if content != original_content:
                    with open(ts_file, 'w', encoding='utf-8') as f:
                        f.write(content)
                    
            except Exception as e:
                print(f"❌ Error processing {ts_file}: {e}")
    
    print(f"\n✅ SUCCESS: Removed {total_fixes} empty import statements from {files_modified} files")
    return files_modified, total_fixes

if __name__ == '__main__':
    print("🔧 SURGICAL FIX: Removing empty import statements...")
    modified_files, total_fixes = fix_empty_imports()
    
    if modified_files > 0:
        print(f"\n🎯 COMPLETE: Cleaned up {total_fixes} empty imports from {modified_files} files")
        print("💡 Recommendation: Run 'npx tsc --noEmit --skipLibCheck' to verify fixes")
    else:
        print("\n💤 No empty import statements found")