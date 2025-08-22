#!/usr/bin/env python3
"""
EMERGENCY: Fix all FIXME_CORRUPTED_IMPORT placeholders with correct component paths
"""
import os
import re
from pathlib import Path

def fix_fixme_imports():
    """Fix all FIXME_CORRUPTED_IMPORT placeholders"""
    client_dir = Path(".")
    src_root = client_dir / "src"
    
    if not src_root.exists():
        print("❌ ERROR: src directory not found")
        return
    
    print("🚨 EMERGENCY: Fixing FIXME_CORRUPTED_IMPORT placeholders")
    print("=" * 60)
    
    files_fixed = 0
    
    # Process all TypeScript files with FIXME_CORRUPTED_IMPORT
    for ts_file in src_root.rglob("*.ts"):
        try:
            content = ts_file.read_text(encoding='utf-8')
            if 'FIXME_CORRUPTED_IMPORT' not in content:
                continue
                
            original_content = content
            
            # Get module directory to infer component paths
            module_dir = ts_file.parent
            module_name = ts_file.stem.replace('.module', '')
            
            # Common patterns to fix
            fixes = [
                # Component imports - look for component file in same directory
                (rf'import\s*{{\s*([^}}]*Component[^}}]*)\s*}}\s*from\s*[\'"]\.\/FIXME_CORRUPTED_IMPORT[\'"];',
                 lambda m: f'import {{ {m.group(1)} }} from \'./{module_name}.component\';'),
                
                # Module imports - common patterns
                (r'from\s*[\'"]\.\/FIXME_CORRUPTED_IMPORT[\'"];',
                 f'from \'./{module_name}.component\';'),
                
                # Specific known patterns
                (r'import\s*{\s*TipDownloadFileModule\s*}\s*from\s*[\'"]\.\/FIXME_CORRUPTED_IMPORT[\'"];',
                 'import { TipDownloadFileModule } from \'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module\';'),
                
                (r'import\s*{\s*TipNavigationBarModule\s*}\s*from\s*[\'"]\.\/FIXME_CORRUPTED_IMPORT[\'"];',
                 'import { TipNavigationBarModule } from \'src/sm_client/app/common/tipNavigationBar/tipNavigationBar.module\';'),
                
                (r'import\s*{\s*TipAttributeDirectivesModule\s*}\s*from\s*[\'"]\.\/FIXME_CORRUPTED_IMPORT[\'"];',
                 'import { TipAttributeDirectivesModule } from \'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module\';'),
                
                (r'import\s*{\s*TipDateFieldModule\s*}\s*from\s*[\'"]\.\/FIXME_CORRUPTED_IMPORT[\'"];',
                 'import { TipDateFieldModule } from \'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module\';'),
                
                (r'import\s*{\s*GenericCodeMaintenanceTabsModule\s*}\s*from\s*[\'"]\.\/FIXME_CORRUPTED_IMPORT[\'"];',
                 'import { GenericCodeMaintenanceTabsModule } from \'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module\';'),
            ]
            
            # Apply fixes
            for pattern, replacement in fixes:
                if callable(replacement):
                    content = re.sub(pattern, replacement, content)
                else:
                    content = re.sub(pattern, replacement, content)
            
            # For remaining FIXME imports, try to infer the component name
            remaining_fixme = re.findall(r'import\s*{\s*([^}]+)\s*}\s*from\s*[\'"]\.\/FIXME_CORRUPTED_IMPORT[\'"];', content)
            for import_name in remaining_fixme:
                import_name = import_name.strip()
                if 'Component' in import_name:
                    # Likely a component
                    component_name = import_name.replace('Component', '').lower()
                    content = content.replace(
                        f'import {{ {import_name} }} from \'./FIXME_CORRUPTED_IMPORT\';',
                        f'import {{ {import_name} }} from \'./{component_name}.component\';'
                    )
                elif 'Module' in import_name and not any(x in import_name for x in ['TipDownloadFileModule', 'TipNavigationBarModule']):
                    # Likely a local module
                    module_base = import_name.replace('Module', '').lower()
                    content = content.replace(
                        f'import {{ {import_name} }} from \'./FIXME_CORRUPTED_IMPORT\';',
                        f'import {{ {import_name} }} from \'./{module_base}/{module_base}.module\';'
                    )
            
            if content != original_content:
                ts_file.write_text(content, encoding='utf-8')
                files_fixed += 1
                print(f"  ✅ Fixed FIXME imports in {ts_file}")
                
        except Exception as e:
            print(f"  ❌ Error fixing {ts_file}: {e}")
    
    print(f"\n✅ FIXME IMPORT CLEANUP:")
    print(f"   Files fixed: {files_fixed}")
    print(f"\n⚠️  Some imports may still need manual correction")

if __name__ == "__main__":
    fix_fixme_imports()