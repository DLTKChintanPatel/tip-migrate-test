#!/usr/bin/env python3
"""
FIX NC IDENTIFICATION COMPONENT
Fix the specific TypeScript syntax errors in ncIdentification.component.ts
"""

import os
import re

def fix_nc_identification():
    """Fix specific syntax errors in ncIdentification.component.ts"""
    print("🔧 FIXING NC IDENTIFICATION COMPONENT")
    
    file_path = "src/sm_client/app/components/nonconformance/ncIdentification/ncIdentification.component.ts"
    
    if not os.path.exists(file_path):
        print(f"❌ File not found: {file_path}")
        return False
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        changes_made = 0
        
        # Fix single slash comments to double slash comments
        # Pattern 1: Fix single slash at start of line with whitespace
        pattern1 = re.compile(r'^(\s*)/ ', re.MULTILINE)
        matches1 = pattern1.findall(content)
        content = pattern1.sub(r'\1// ', content)
        changes_made += len(matches1)
        
        # Pattern 2: Fix single slash in middle of line
        pattern2 = re.compile(r'(?<![/\*\"])(\s+)/ ([A-Za-z])', re.MULTILINE)
        matches2 = pattern2.findall(content)
        content = pattern2.sub(r'\1// \2', content)
        changes_made += len(matches2)
        
        # Pattern 3: Fix specific problematic single slash patterns
        patterns_to_fix = [
            (r'(\s+)/([A-Z])', r'\1//\2'),  # Space + slash + capital letter
            (r'(\s+)/(\s*[a-z])', r'\1//\2'),  # Space + slash + lowercase letter
            (r'/Load default', r'//Load default'),
            (r'/Must be same', r'//Must be same'),
            (r'/clear out', r'//clear out'),
            (r'/navigation', r'//navigation'),
            (r'/TODO:', r'//TODO:'),
            (r'/FIXME:', r'//FIXME:'),
            (r'/NOTE:', r'//NOTE:'),
            (r'/HACK:', r'//HACK:'),
            (r'/DEBUG:', r'//DEBUG:'),
            (r'/End of', r'//End of'),
            (r'/Beginning of', r'//Beginning of'),
            (r'/Start of', r'//Start of'),
            (r'/Initialize', r'//Initialize'),
            (r'/Setup', r'//Setup'),
            (r'/Cleanup', r'//Cleanup'),
            (r'/Check', r'//Check'),
            (r'/Validate', r'//Validate'),
            (r'/Process', r'//Process'),
            (r'/Update', r'//Update'),
            (r'/Create', r'//Create'),
            (r'/Delete', r'//Delete'),
            (r'/Save', r'//Save'),
            (r'/Get', r'//Get'),
            (r'/Set', r'//Set'),
            (r'/Handle', r'//Handle'),
            (r'/Fix', r'//Fix'),
            (r'/Event', r'//Event'),
            (r'/Function', r'//Function'),
            (r'/Method', r'//Method'),
        ]
        
        for old_pattern, new_pattern in patterns_to_fix:
            matches = re.findall(old_pattern, content)
            if matches:
                content = re.sub(old_pattern, new_pattern, content)
                changes_made += len(matches)
        
        # Additional specific fixes for this component
        # Fix incomplete method calls and object properties
        lines = content.split('\n')
        fixed_lines = []
        
        for i, line in enumerate(lines):
            stripped = line.strip()
            
            # Skip empty lines and proper comments
            if not stripped or stripped.startswith('//') or stripped.startswith('/*'):
                fixed_lines.append(line)
                continue
            
            # Fix trailing commas before closing braces/parens
            if stripped.endswith(',') and i < len(lines) - 1:
                next_line = lines[i + 1].strip() if i + 1 < len(lines) else ''
                if next_line.startswith('}') or next_line.startswith(')'):
                    line = line.rstrip().rstrip(',')
                    changes_made += 1
            
            # Fix missing semicolons after variable declarations/assignments
            if ('=' in stripped and 
                not stripped.endswith(';') and 
                not stripped.endswith(',') and 
                not stripped.endswith('{') and
                not stripped.endswith('(') and
                not stripped.endswith(')') and
                not stripped.startswith('if') and
                not stripped.startswith('for') and
                not stripped.startswith('while') and
                not stripped.startswith('function') and
                not 'function' in stripped and
                not stripped.startswith('export') and
                not stripped.startswith('import')):
                
                if i < len(lines) - 1:
                    next_line = lines[i + 1].strip() if i + 1 < len(lines) else ''
                    if (next_line == '' or 
                        next_line.startswith('}') or 
                        next_line.startswith('if') or
                        next_line.startswith('for') or
                        next_line.startswith('while') or
                        next_line.startswith('let') or
                        next_line.startswith('const') or
                        next_line.startswith('var') or
                        next_line.startswith('this.') or
                        next_line.startswith('return')):
                        line += ';'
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
    print("🔧 FIXING NC IDENTIFICATION SYNTAX ERRORS")
    print("=" * 70)
    
    success = fix_nc_identification()
    
    if success:
        print(f"\n🎆 NC IDENTIFICATION FIXES COMPLETE!")
    else:
        print(f"\n❌ Could not fix all issues")
    
    print("\nChecking error count reduction...")
    
    try:
        import subprocess
        result = subprocess.run([
            'bash', '-c',
            'npx tsc --noEmit --skipLibCheck 2>&1 | grep -c "error TS"'
        ], capture_output=True, text=True, timeout=60)
        
        if result.stdout.strip():
            error_count = int(result.stdout.strip())
            print(f"📊 Current TypeScript error count: {error_count}")
        
    except Exception as e:
        print(f"❌ Could not count errors: {e}")

if __name__ == "__main__":
    main()