#!/usr/bin/env python3
"""
PRODUCTION CRITICAL: Systematic Angular 20 Migration Error Fixer
Captures build errors and applies targeted fixes automatically
"""

import os
import re
import subprocess
import json
from pathlib import Path
from typing import List, Dict, Tuple

class AngularErrorFixer:
    def __init__(self, project_root: str):
        self.project_root = Path(project_root)
        self.src_root = self.project_root / "src" / "sm_client" / "app"
        self.navigation_service_path = "src/sm_client/app/services/navigation.service.ts"
        self.errors = {
            'import_path_errors': [],
            'uirouter_errors': [],
            'module_export_errors': [],
            'compilation_errors': []
        }
        
    def run_build_and_capture_errors(self) -> List[str]:
        """Run npm build and capture all error output"""
        print("🔍 Running build to capture errors...")
        
        try:
            result = subprocess.run(
                ['npm', 'run', 'build'],
                cwd=self.project_root,
                capture_output=True,
                text=True,
                timeout=600  # 10 minute timeout
            )
            
            error_output = result.stderr
            self.parse_build_errors(error_output)
            return error_output.split('\n')
            
        except subprocess.TimeoutExpired:
            print("❌ Build timed out - will work with existing error patterns")
            return []
        except Exception as e:
            print(f"❌ Build failed: {e}")
            return []
    
    def parse_build_errors(self, error_output: str):
        """Parse build output and categorize errors"""
        lines = error_output.split('\n')
        
        for line in lines:
            # NavigationService import path errors
            if "Can't resolve" in line and "services/navigation.service" in line:
                file_match = re.search(r"./([^']+\.component\.ts)", line)
                if file_match:
                    self.errors['import_path_errors'].append(file_match.group(1))
            
            # UI-Router import errors
            elif "Can't resolve '@uirouter/" in line:
                file_match = re.search(r"./([^']+\.ts)", line)
                if file_match:
                    self.errors['uirouter_errors'].append(file_match.group(1))
            
            # Module export errors
            elif "was not found in" in line and "module has no exports" in line:
                file_match = re.search(r"./([^']+\.ts)", line)
                if file_match:
                    self.errors['module_export_errors'].append(file_match.group(1))
            
            # General compilation errors
            elif "Error:" in line and ".ts:" in line:
                self.errors['compilation_errors'].append(line.strip())
    
    def calculate_relative_path(self, from_file: str, to_file: str) -> str:
        """Calculate correct relative path from one file to another"""
        from_path = Path(from_file).parent
        to_path = Path(to_file)
        
        try:
            relative = os.path.relpath(to_path, from_path)
            return relative.replace('\\', '/')  # Ensure forward slashes
        except ValueError:
            # Fallback if paths are on different drives
            return to_file
    
    def fix_navigation_service_imports(self) -> int:
        """Fix all NavigationService import path errors"""
        fixes_applied = 0
        
        print("🔧 Fixing NavigationService import paths...")
        
        for error_file in self.errors['import_path_errors']:
            file_path = self.src_root / error_file
            
            if not file_path.exists():
                continue
                
            try:
                with open(file_path, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                # Calculate correct relative path
                correct_path = self.calculate_relative_path(
                    str(file_path), 
                    str(self.src_root / "services" / "navigation.service")
                )
                
                # Fix import patterns
                patterns_to_fix = [
                    r"import\s*{\s*NavigationService\s*}\s*from\s*['\"]([^'\"]+/services/navigation\.service)['\"]",
                    r"import\s*{\s*NavigationService\s*}\s*from\s*['\"]([^'\"]*navigation\.service)['\"]"
                ]
                
                fixed = False
                for pattern in patterns_to_fix:
                    if re.search(pattern, content):
                        content = re.sub(
                            pattern,
                            f"import {{ NavigationService }} from '{correct_path}'",
                            content
                        )
                        fixed = True
                
                if fixed:
                    with open(file_path, 'w', encoding='utf-8') as f:
                        f.write(content)
                    fixes_applied += 1
                    print(f"  ✅ Fixed: {error_file}")
                
            except Exception as e:
                print(f"  ❌ Error fixing {error_file}: {e}")
        
        return fixes_applied
    
    def fix_uirouter_imports(self) -> int:
        """Remove UI-Router imports and replace with NavigationService"""
        fixes_applied = 0
        
        print("🔧 Fixing UI-Router imports...")
        
        for error_file in self.errors['uirouter_errors']:
            file_path = self.src_root / error_file
            
            if not file_path.exists():
                continue
                
            try:
                with open(file_path, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                original_content = content
                
                # Remove UI-Router imports
                uirouter_patterns = [
                    r"import\s*{\s*[^}]*UIRouter[^}]*\s*}\s*from\s*['\"]@uirouter/angular['\"];\s*",
                    r"import\s*{\s*[^}]*UIRouter[^}]*\s*}\s*from\s*['\"]@uirouter/core['\"];\s*",
                    r"import\s*{\s*UIRouter\s*}\s*from\s*['\"]@uirouter/[^'\"]+['\"];\s*"
                ]
                
                for pattern in uirouter_patterns:
                    content = re.sub(pattern, '', content, flags=re.MULTILINE)
                
                # Add NavigationService import if UIRouter was removed and NavigationService not present
                if content != original_content and 'NavigationService' not in content:
                    correct_path = self.calculate_relative_path(
                        str(file_path), 
                        str(self.src_root / "services" / "navigation.service")
                    )
                    
                    # Add import after existing imports
                    import_insertion = f"// MIGRATION: UI-Router removed, using NavigationService\nimport {{ NavigationService }} from '{correct_path}';\n"
                    
                    # Find a good place to insert the import
                    if re.search(r'^import\s+.*from\s+[\'"][^\'\"]+[\'"];?\s*$', content, re.MULTILINE):
                        content = re.sub(
                            r'(^import\s+.*from\s+[\'"][^\'\"]+[\'"];?\s*$)',
                            r'\1\n' + import_insertion,
                            content,
                            count=1,
                            flags=re.MULTILINE
                        )
                    else:
                        content = import_insertion + content
                
                # Fix constructor parameters
                content = re.sub(
                    r'(\s+)uiRouter:\s*UIRouter',
                    r'\1navigationService: NavigationService',
                    content
                )
                
                # Fix common method calls
                content = re.sub(
                    r'this\.uiRouter\.stateService\.go\(',
                    'this.navigationService.goToState(',
                    content
                )
                
                if content != original_content:
                    with open(file_path, 'w', encoding='utf-8') as f:
                        f.write(content)
                    fixes_applied += 1
                    print(f"  ✅ Fixed: {error_file}")
                
            except Exception as e:
                print(f"  ❌ Error fixing {error_file}: {e}")
        
        return fixes_applied
    
    def fix_module_exports(self) -> int:
        """Fix missing module exports"""
        fixes_applied = 0
        
        print("🔧 Fixing module export errors...")
        
        for error_file in self.errors['module_export_errors']:
            file_path = self.src_root / error_file
            
            if not file_path.exists():
                continue
                
            try:
                with open(file_path, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                # Check if module class exists but export is missing
                class_match = re.search(r'class\s+(\w+Module)\s*{', content)
                if class_match:
                    module_name = class_match.group(1)
                    
                    # Add export if missing
                    if f'export {{ {module_name} }}' not in content and f'export class {module_name}' not in content:
                        content += f'\n\nexport {{ {module_name} }};'
                        
                        with open(file_path, 'w', encoding='utf-8') as f:
                            f.write(content)
                        fixes_applied += 1
                        print(f"  ✅ Fixed export: {error_file}")
                
            except Exception as e:
                print(f"  ❌ Error fixing {error_file}: {e}")
        
        return fixes_applied
    
    def scan_all_files_for_patterns(self):
        """Proactively scan all TypeScript files for common error patterns"""
        print("🔍 Scanning all files for error patterns...")
        
        ts_files = list(self.src_root.glob('**/*.ts'))
        
        for ts_file in ts_files:
            if ts_file.is_file():
                try:
                    with open(ts_file, 'r', encoding='utf-8') as f:
                        content = f.read()
                    
                    relative_path = str(ts_file.relative_to(self.src_root))
                    
                    # Check for NavigationService import issues
                    if 'NavigationService' in content and '../' in content:
                        nav_imports = re.findall(r"import\s*{\s*NavigationService\s*}\s*from\s*['\"]([^'\"]+)['\"]", content)
                        for import_path in nav_imports:
                            if 'navigation.service' in import_path and not self.is_valid_path(ts_file, import_path):
                                if relative_path not in self.errors['import_path_errors']:
                                    self.errors['import_path_errors'].append(relative_path)
                    
                    # Check for UI-Router imports
                    if '@uirouter/' in content:
                        if relative_path not in self.errors['uirouter_errors']:
                            self.errors['uirouter_errors'].append(relative_path)
                
                except Exception as e:
                    continue
    
    def is_valid_path(self, from_file: Path, import_path: str) -> bool:
        """Check if an import path resolves to an existing file"""
        try:
            if import_path.startswith('./') or import_path.startswith('../'):
                resolved_path = (from_file.parent / import_path).resolve()
                return resolved_path.exists() or (resolved_path.parent / (resolved_path.name + '.ts')).exists()
            return True
        except:
            return False
    
    def generate_report(self) -> Dict:
        """Generate comprehensive error report"""
        report = {
            'total_import_path_errors': len(self.errors['import_path_errors']),
            'total_uirouter_errors': len(self.errors['uirouter_errors']),
            'total_module_export_errors': len(self.errors['module_export_errors']),
            'total_compilation_errors': len(self.errors['compilation_errors']),
            'errors': self.errors
        }
        
        return report
    
    def run_complete_fix(self):
        """Run the complete systematic fix process"""
        print("🚀 PRODUCTION CRITICAL: Starting systematic Angular error fixes")
        print("=" * 60)
        
        # Step 1: Capture errors from build
        self.run_build_and_capture_errors()
        
        # Step 2: Proactive file scanning
        self.scan_all_files_for_patterns()
        
        # Step 3: Generate initial report
        initial_report = self.generate_report()
        print(f"📊 ERRORS FOUND:")
        print(f"  - NavigationService import errors: {initial_report['total_import_path_errors']}")
        print(f"  - UI-Router import errors: {initial_report['total_uirouter_errors']}")
        print(f"  - Module export errors: {initial_report['total_module_export_errors']}")
        print(f"  - Other compilation errors: {initial_report['total_compilation_errors']}")
        print()
        
        # Step 4: Apply fixes
        nav_fixes = self.fix_navigation_service_imports()
        ui_fixes = self.fix_uirouter_imports()
        export_fixes = self.fix_module_exports()
        
        # Step 5: Final report
        print("=" * 60)
        print("✅ SYSTEMATIC FIX COMPLETE:")
        print(f"  - NavigationService imports fixed: {nav_fixes}")
        print(f"  - UI-Router imports fixed: {ui_fixes}")
        print(f"  - Module exports fixed: {export_fixes}")
        print(f"  - Total fixes applied: {nav_fixes + ui_fixes + export_fixes}")
        print()
        print("🔨 Ready for production build verification!")

if __name__ == "__main__":
    fixer = AngularErrorFixer("/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client")
    fixer.run_complete_fix()