#!/usr/bin/env python3
"""
FIX SHOP FLOOR EXECUTION COMPONENT
Fix the specific TypeScript syntax errors in shopFloorExecution.component.ts
"""

import os
import re

def fix_shop_floor_execution():
    """Fix specific syntax errors in shopFloorExecution.component.ts"""
    print("🔧 FIXING SHOP FLOOR EXECUTION COMPONENT")
    
    file_path = "src/sm_client/app/components/shopFloorExecution/shopFloorExecution.component.ts"
    
    if not os.path.exists(file_path):
        print(f"❌ File not found: {file_path}")
        return False
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        changes_made = 0
        
        # Fix single slash comments to double slash comments
        # Pattern 1: Fix single slash at start of line
        pattern1 = re.compile(r'^(\s*)/ ', re.MULTILINE)
        content = pattern1.sub(r'\1// ', content)
        changes_made += len(pattern1.findall(original_content))
        
        # Pattern 2: Fix single slash in middle of line
        pattern2 = re.compile(r'(?<![/\*\"])(\s+)/ ([A-Za-z])', re.MULTILINE)
        content = pattern2.sub(r'\1// \2', content)
        changes_made += len(pattern2.findall(original_content))
        
        # Pattern 3: Fix specific problematic patterns found in this file type
        patterns_to_fix = [
            # Fix common single slash comment patterns
            (r'/(\w)', r'//\1'),
            (r'(\s+)/(\s+[A-Z][a-z])', r'\1//\2'),
            (r'/Load default', r'//Load default'),
            (r'/Must be same', r'//Must be same'),
            (r'/clear out', r'//clear out'),
            (r'/navigation', r'//navigation'),
            (r'/TODO:', r'//TODO:'),
            (r'/FIXME:', r'//FIXME:'),
            (r'/NOTE:', r'//NOTE:'),
            (r'/HACK:', r'//HACK:'),
            (r'/DEBUG:', r'//DEBUG:'),
        ]
        
        for old_pattern, new_pattern in patterns_to_fix:
            old_count = len(re.findall(old_pattern, content))
            if old_count > 0:
                content = re.sub(old_pattern, new_pattern, content)
                changes_made += old_count
        
        # Fix lines that should end with semicolons
        lines = content.split('\n')
        fixed_lines = []
        
        for i, line in enumerate(lines):
            stripped = line.strip()
            
            # Skip empty lines and comments
            if not stripped or stripped.startswith('//') or stripped.startswith('/*'):
                fixed_lines.append(line)
                continue
            
            # Fix missing semicolons after variable assignments
            if ('=' in stripped and 
                not stripped.endswith(';') and 
                not stripped.endswith(',') and 
                not stripped.endswith('{') and
                not stripped.endswith('(') and
                not stripped.startswith('if') and
                not stripped.startswith('for') and
                not stripped.startswith('while') and
                not stripped.startswith('function') and
                not 'function' in stripped):
                
                line += ';'
                changes_made += 1
            
            # Fix trailing commas before closing braces
            if stripped.endswith(',') and i < len(lines) - 1:
                next_line = lines[i + 1].strip() if i + 1 < len(lines) else ''
                if next_line.startswith('}') or next_line.startswith(')'):
                    line = line.rstrip().rstrip(',')
                    changes_made += 1
            
            fixed_lines.append(line)
        
        if changes_made > 0:
            content = '\n'.join(fixed_lines)
        
        if changes_made > 0:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"  ✅ Fixed {changes_made} syntax issues in: {file_path}")
            return True
        else:
            print(f"  ℹ️ No changes needed in: {file_path}")
            return False
            
    except Exception as e:
        print(f"❌ Error processing {file_path}: {e}")
        return False

def main():
    print("🔧 FIXING SHOP FLOOR EXECUTION SYNTAX ERRORS")
    print("=" * 70)
    
    success = fix_shop_floor_execution()
    
    if success:
        print(f"\n🎆 SHOP FLOOR EXECUTION FIXES COMPLETE!")
    else:
        print(f"\n❌ Could not fix all issues")
    
    print("\nRunning TypeScript check on the specific file...")
    
    try:
        import subprocess
        result = subprocess.run([
            'npx', 'tsc', '--noEmit', '--skipLibCheck',
            'src/sm_client/app/components/shopFloorExecution/shopFloorExecution.component.ts'
        ], capture_output=True, text=True, timeout=60)
        
        if result.returncode == 0:
            print("✅ TypeScript compilation successful for shopFloorExecution.component.ts!")
        else:
            print("📋 Remaining TypeScript errors in shopFloorExecution.component.ts:")
            error_lines = result.stdout.split('\n')[:15]  # First 15 error lines
            for line in error_lines:
                if line.strip():
                    print(f"  {line}")
                    
    except Exception as e:
        print(f"❌ Could not run TypeScript check: {e}")

if __name__ == "__main__":
    main()