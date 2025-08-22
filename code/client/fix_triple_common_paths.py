#!/usr/bin/env python3
"""
FIX TRIPLE /common/common/common/ PATH ISSUES
The TypeScript errors show paths like:
'src/sm_client/app/common/common/dataservice/...'
These should be:
'src/sm_client/app/common/dataservice/...'
"""

import os
import re
import glob

def fix_triple_common_paths():
    """Fix the triple /common/common/common/ path issues (VERY EASY)"""
    print("🎯 FIXING TRIPLE /common/common/common/ PATHS")
    
    component_files = glob.glob("src/sm_client/app/components/**/*.component.ts", recursive=True)
    fixes_applied = 0
    
    for file_path in component_files:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            original_content = content
            changes_made = 0
            
            # Fix triple common paths
            triple_patterns = [
                '/common/common/common/',
                '/common/common/', 
            ]
            
            for pattern in triple_patterns:
                if pattern in content:
                    # Replace with single /common/
                    content = content.replace(pattern, '/common/')
                    changes_made += 1
                    print(f"  🔧 Fixed {pattern} → /common/ in {file_path}")
            
            # Also fix any remaining double slashes
            content = re.sub(r'/+', '/', content)  # Replace multiple slashes with single slash
            
            if content != original_content:
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                fixes_applied += 1
                print(f"  ✅ Fixed paths in: {file_path}")
                
        except Exception as e:
            print(f"❌ Error processing {file_path}: {e}")
    
    print(f"🎆 Fixed triple common paths in {fixes_applied} files")
    return fixes_applied

def fix_specific_typescript_errors():
    """Fix the specific files mentioned in TypeScript errors"""
    print("🎯 TARGETING SPECIFIC TYPESCRIPT ERROR FILES")
    
    # The specific file mentioned in the error
    error_file = "src/sm_client/app/components/accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroup.component.ts"
    
    if not os.path.exists(error_file):
        print(f"❌ File not found: {error_file}")
        return 0
    
    try:
        with open(error_file, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Fix the specific wrong import patterns from the error
        wrong_imports = {
            "'src/sm_client/app/common/common/dataservice/angularDataService.service'": "'src/sm_client/app/common/dataservice/angularDataService.service'",
            "'src/sm_client/app/common/common/dataservice/dto/securityGroupSaveRequestDTO.model'": "'src/sm_client/app/common/dataservice/dto/securityGroupSaveRequestDTO.model'",
            "'src/sm_client/app/common/common/localizationService/localizationService.type'": "'src/sm_client/app/common/localizationService/localizationService.type'",
            "'src/sm_client/app/common/common/": "'src/sm_client/app/common/",
            "'src/sm_client/app/common/": "'src/sm_client/app/common/"
        }
        
        changes_made = 0
        for wrong, correct in wrong_imports.items():
            if wrong in content:
                content = content.replace(wrong, correct)
                changes_made += 1
                print(f"  🔧 Fixed: {wrong} → {correct}")
        
        if changes_made > 0:
            with open(error_file, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"  ✅ Fixed {changes_made} imports in: {error_file}")
            return 1
        else:
            print(f"  ℹ️ No changes needed in: {error_file}")
            return 0
            
    except Exception as e:
        print(f"❌ Error processing {error_file}: {e}")
        return 0

def run_typescript_check():
    """Run TypeScript check to see remaining errors"""
    print("🔍 RUNNING TYPESCRIPT CHECK...")
    
    try:
        import subprocess
        result = subprocess.run(['npx', 'tsc', '--noEmit'], 
                              capture_output=True, text=True, timeout=120)
        
        if result.returncode == 0:
            print("✅ TypeScript compilation successful!")
            return True
        else:
            print("📋 Remaining TypeScript errors:")
            error_lines = result.stdout.split('\n')[:20]  # First 20 error lines
            for line in error_lines:
                if line.strip():
                    print(f"  {line}")
            return False
            
    except subprocess.TimeoutExpired:
        print("⏰ TypeScript check timed out - still processing...")
        return False
    except Exception as e:
        print(f"❌ Could not run TypeScript check: {e}")
        return False

def main():
    print("🎯 FIXING TRIPLE /common/common/common/ PATH ISSUES")
    print("=" * 70)
    
    total_fixes = 0
    
    # Step 1: Fix specific file from TypeScript error
    total_fixes += fix_specific_typescript_errors()
    
    # Step 2: Fix all triple common paths across codebase
    total_fixes += fix_triple_common_paths()
    
    print(f"\n🎆 PATH FIXES COMPLETE!")
    print(f"Total files fixed: {total_fixes}")
    
    # Step 3: Run TypeScript check to see what's left
    print("\n" + "="*70)
    if run_typescript_check():
        print("🎉 All TypeScript errors fixed!")
    else:
        print("📝 More errors remain - ready for next batch fix!")

if __name__ == "__main__":
    main()