#!/usr/bin/env python3
"""
FIX RI MAINTENANCE IDENTIFICATION COMPONENT
Fix the specific TypeScript syntax errors in riMaintenanceIdentification.component.ts
"""

import os
import re

def fix_ri_maintenance():
    """Fix specific syntax errors in riMaintenanceIdentification.component.ts"""
    print("🔧 FIXING RI MAINTENANCE IDENTIFICATION COMPONENT")
    
    file_path = "src/sm_client/app/components/riMaintenance/riMaintenanceIdentification/riMaintenanceIdentification.component.ts"
    
    if not os.path.exists(file_path):
        print(f"❌ File not found: {file_path}")
        return False
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        changes_made = 0
        
        # Fix single slash comments comprehensively
        patterns_to_fix = [
            # Pattern 1: Single slash at start of line with whitespace
            (r'^(\s*)/ ', r'\1// '),
            # Pattern 2: Single slash in middle with space after
            (r'(?<![/\*\"])(\s+)/ ([A-Za-z])', r'\1// \2'),
            # Pattern 3: Single slash with capital letters
            (r'(\s+)/([A-Z])', r'\1//\2'),
            # Pattern 4: Single slash with lowercase letters  
            (r'(\s+)/(\s*[a-z])', r'\1//\2'),
            # Pattern 5: Common comment starters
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
            (r'/Component', r'//Component'),
            (r'/Service', r'//Service'),
            (r'/Controller', r'//Controller'),
            (r'/Directive', r'//Directive'),
            (r'/Filter', r'//Filter'),
            (r'/Factory', r'//Factory'),
            (r'/Provider', r'//Provider'),
            # Pattern 6: Single slash with numbers or special patterns
            (r'/(\d)', r'//\1'),
            (r'/\$', r'//\$'),
            (r'/this\.', r'//this.'),
            (r'/if ', r'//if '),
            (r'/for ', r'//for '),
            (r'/while ', r'//while '),
            (r'/return ', r'//return '),
            (r'/var ', r'//var '),
            (r'/let ', r'//let '),
            (r'/const ', r'//const '),
        ]
        
        for old_pattern, new_pattern in patterns_to_fix:
            matches = re.findall(old_pattern, content, re.MULTILINE)
            if matches:
                content = re.sub(old_pattern, new_pattern, content, flags=re.MULTILINE)
                changes_made += len(matches)
        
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
    print("🔧 FIXING RI MAINTENANCE IDENTIFICATION SYNTAX ERRORS")
    print("=" * 70)
    
    success = fix_ri_maintenance()
    
    if success:
        print(f"\n🎆 RI MAINTENANCE IDENTIFICATION FIXES COMPLETE!")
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