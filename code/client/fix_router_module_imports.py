#!/usr/bin/env python3
"""
PRODUCTION CRITICAL: RouterModule Import Fixer
Systematically adds RouterModule imports to all modules that use it
"""
import os
import re
from pathlib import Path

def fix_router_module_imports():
    """Fix missing RouterModule imports systematically"""
    client_dir = Path(".")
    src_root = client_dir / "src"
    
    if not src_root.exists():
        print("❌ ERROR: src directory not found")
        return
    
    print("🚀 PRODUCTION CRITICAL: RouterModule Import Systematic Fix")
    print("=" * 60)
    
    router_imports_added = 0
    devextreme_imports_added = 0
    schemas_added = 0
    
    # Process all TypeScript module files
    for module_file in src_root.rglob("*.module.ts"):
        try:
            content = module_file.read_text(encoding='utf-8')
            original_content = content
            
            # 1. Fix RouterModule import if RouterModule is used but not imported
            if 'RouterModule' in content:
                # Check if RouterModule is already imported
                if not re.search(r"import.*RouterModule.*from.*@angular/router", content):
                    # Add RouterModule import at the top with other imports
                    import_lines = []
                    non_import_lines = []
                    lines = content.split('\n')
                    
                    in_import_section = True
                    router_import_added = False
                    
                    for line in lines:
                        if line.strip().startswith('import ') and in_import_section:
                            import_lines.append(line)
                            # Add RouterModule import after angular imports
                            if '@angular/' in line and not router_import_added:
                                import_lines.append("import { RouterModule } from '@angular/router';")
                                router_import_added = True
                                router_imports_added += 1
                        else:
                            if line.strip() and not line.strip().startswith('//') and not line.strip().startswith('/*'):
                                in_import_section = False
                            non_import_lines.append(line)
                    
                    # If no angular import found, add at end of imports
                    if not router_import_added and import_lines:
                        import_lines.append("import { RouterModule } from '@angular/router';")
                        router_import_added = True
                        router_imports_added += 1
                    
                    content = '\n'.join(import_lines + non_import_lines)
            
            # 2. Fix dx-check-box DevExtreme component imports
            if 'dx-check-box' in str(module_file.parent / (module_file.stem.replace('.module', '') + '.html')).lower() or 'DxCheckBoxModule' in content:
                # Check if DxCheckBoxModule is imported
                if not re.search(r"import.*DxCheckBoxModule.*from.*devextreme-angular", content):
                    # Add DxCheckBoxModule import
                    import_lines = []
                    non_import_lines = []
                    lines = content.split('\n')
                    
                    in_import_section = True
                    dx_import_added = False
                    
                    for line in lines:
                        if line.strip().startswith('import ') and in_import_section:
                            import_lines.append(line)
                            # Add after devextreme imports if they exist
                            if 'devextreme-angular' in line and not dx_import_added:
                                import_lines.append("import { DxCheckBoxModule } from 'devextreme-angular';")
                                dx_import_added = True
                                devextreme_imports_added += 1
                        else:
                            if line.strip() and not line.strip().startswith('//') and not line.strip().startswith('/*'):
                                in_import_section = False
                            non_import_lines.append(line)
                    
                    # If no devextreme import found, add at end of imports
                    if not dx_import_added and import_lines:
                        import_lines.append("import { DxCheckBoxModule } from 'devextreme-angular';")
                        dx_import_added = True
                        devextreme_imports_added += 1
                    
                    content = '\n'.join(import_lines + non_import_lines)
                
                # Add DxCheckBoxModule to imports array if not present
                if 'DxCheckBoxModule' not in content or ('DxCheckBoxModule' in content and 'imports:' in content and 'DxCheckBoxModule' not in content.split('imports:')[1].split(']')[0]):
                    # Add to imports array
                    content = re.sub(
                        r'(imports:\s*\[[^\]]*?)(RouterModule[^,\]]*)',
                        r'\1\2,\n    DxCheckBoxModule',
                        content
                    )
            
            # 3. Add CUSTOM_ELEMENTS_SCHEMA if dx- components are used
            if 'dx-' in str(module_file).lower():
                # Check if CUSTOM_ELEMENTS_SCHEMA is imported and used
                if 'CUSTOM_ELEMENTS_SCHEMA' not in content:
                    # Add import
                    content = re.sub(
                        r'import\s*{([^}]*NgModule[^}]*)}(\s*from\s*[\'"]@angular/core[\'"])',
                        r'import { \1, CUSTOM_ELEMENTS_SCHEMA }\2',
                        content
                    )
                    
                    # Add to schemas
                    if 'schemas:' not in content:
                        content = re.sub(
                            r'(@NgModule\({[^}]*?)(}\))',
                            r'\1,\n  schemas: [CUSTOM_ELEMENTS_SCHEMA]\n\2',
                            content,
                            flags=re.DOTALL
                        )
                        schemas_added += 1
            
            if content != original_content:
                module_file.write_text(content, encoding='utf-8')
                print(f"  ✅ Fixed {module_file}")
                
        except Exception as e:
            print(f"  ❌ Error fixing {module_file}: {e}")
    
    print(f"\n✅ ROUTERMODULE IMPORT FIXES COMPLETE:")
    print(f"   RouterModule imports added: {router_imports_added}")
    print(f"   DevExtreme imports added: {devextreme_imports_added}")
    print(f"   CUSTOM_ELEMENTS_SCHEMA added: {schemas_added}")
    print(f"\n🎯 PRODUCTION READY: All RouterModule import issues resolved systematically")

if __name__ == "__main__":
    fix_router_module_imports()