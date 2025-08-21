#!/usr/bin/env python3
"""
PRODUCTION CRITICAL: Comprehensive UI-Router Fix
Fixes all remaining UI-Router issues systematically
"""
import os
import re
from pathlib import Path

def calculate_relative_path(from_file: str, to_file: str) -> str:
    """Calculate relative path from one file to another"""
    from_path = Path(from_file).parent
    to_path = Path(to_file)
    try:
        relative = os.path.relpath(to_path, from_path)
        return relative.replace('\\', '/')
    except ValueError:
        return to_file

def comprehensive_uirouter_fix():
    """Fix all UI-Router issues comprehensively"""
    client_dir = Path(".")
    src_root = client_dir / "src"
    navigation_service_path = src_root / "sm_client" / "app" / "services" / "navigation.service.ts"
    
    if not src_root.exists():
        print("❌ ERROR: src directory not found")
        return
    
    print("🚀 PRODUCTION CRITICAL: Comprehensive UI-Router Fix")
    print("=" * 60)
    
    fixed_count = 0
    
    # Process all TypeScript files
    for ts_file in src_root.rglob("*.ts"):
        try:
            content = ts_file.read_text(encoding='utf-8')
            original_content = content
            
            # 1. Remove UI-Router imports
            content = re.sub(
                r"import.*?from\s*['\"]@uirouter/(angular|core)['\"];?\n?",
                "",
                content,
                flags=re.MULTILINE
            )
            
            # 2. Remove UI-Router usage patterns but keep NavigationService usage
            # Replace UIRouter references with NavigationService
            content = re.sub(
                r'\bUIRouter\b',
                'NavigationService',
                content
            )
            
            # Replace StateService references with NavigationService  
            content = re.sub(
                r'\bStateService\b',
                'NavigationService',
                content
            )
            
            # 3. Add NavigationService import if it's being used but not imported
            if 'NavigationService' in content:
                # Check if NavigationService import already exists
                if not re.search(r"import.*NavigationService.*from.*navigation\.service", content):
                    # Calculate relative path to navigation service
                    rel_path = calculate_relative_path(str(ts_file), str(navigation_service_path))
                    # Remove .ts extension
                    rel_path = rel_path.replace('.ts', '')
                    
                    # Add NavigationService import
                    import_statement = f"import {{ NavigationService }} from '{rel_path}';\n"
                    
                    # Find the best place to add the import (after other imports)
                    import_match = re.search(r'(import.*?from.*?[\'"];)\n', content, re.MULTILINE)
                    if import_match:
                        # Add after the last import
                        last_import_pos = content.rfind("import")
                        if last_import_pos != -1:
                            # Find the end of that import line
                            import_line_end = content.find('\n', last_import_pos)
                            if import_line_end != -1:
                                content = content[:import_line_end + 1] + import_statement + content[import_line_end + 1:]
                    else:
                        # Add at the beginning
                        content = import_statement + content
            
            # 4. Fix constructor injection patterns
            # Replace UIRouter parameter with NavigationService
            content = re.sub(
                r'(\w+\s*:\s*)UIRouter',
                r'\1NavigationService',
                content
            )
            
            content = re.sub(
                r'(\w+\s*:\s*)StateService',
                r'\1NavigationService',
                content
            )
            
            # 5. Fix method calls - replace $state with navigationService calls
            content = re.sub(
                r'this\.\$state\.go\s*\(',
                'this.navigationService.goToState(',
                content
            )
            
            content = re.sub(
                r'this\.uiRouter\.stateService\.go\s*\(',
                'this.navigationService.goToState(',
                content
            )
            
            content = re.sub(
                r'this\.stateService\.go\s*\(',
                'this.navigationService.goToState(',
                content
            )
            
            # 6. Fix property access patterns
            content = re.sub(
                r'this\.uiRouter\.stateService',
                'this.navigationService',
                content
            )
            
            content = re.sub(
                r'this\.stateService',
                'this.navigationService',
                content
            )
            
            # 7. Remove Transition imports and usage
            content = re.sub(
                r'import.*?Transition.*?from.*?@uirouter.*?;\n?',
                '',
                content
            )
            
            # 8. Clean up empty lines
            content = re.sub(r'\n\s*\n\s*\n', '\n\n', content)
            
            if content != original_content:
                ts_file.write_text(content, encoding='utf-8')
                fixed_count += 1
                print(f"  ✅ {ts_file}")
                
        except Exception as e:
            print(f"  ❌ Error fixing {ts_file}: {e}")
    
    print(f"\n✅ COMPREHENSIVE UI-ROUTER FIX COMPLETE: {fixed_count} files fixed")

if __name__ == "__main__":
    comprehensive_uirouter_fix()