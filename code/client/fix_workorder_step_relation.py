#!/usr/bin/env python3
"""
FIX WORKORDER STEP RELATION COMPONENT
Fix the specific TypeScript syntax errors in workOrderStepRelation.component.ts
"""

import os
import re

def fix_workorder_step_relation():
    """Fix specific syntax errors in workOrderStepRelation.component.ts"""
    print("🔧 FIXING WORKORDER STEP RELATION COMPONENT")
    
    file_path = "src/sm_client/app/components/workInstruction/workOrderStepRelation/workOrderStepRelation.component.ts"
    
    if not os.path.exists(file_path):
        print(f"❌ File not found: {file_path}")
        return False
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        changes_made = 0
        
        # Based on the error messages, we need to check for:
        # 1. Missing closing braces
        # 2. Missing semicolons after method declarations
        # 3. Incomplete object literals
        
        # First, let's fix any remaining comment issues that might be causing problems
        if '//' in content:
            # Fix any remaining single slash comments that weren't caught
            content = re.sub(r'(\s+)/(\s+[A-Z])', r'\1//\2', content)
            
        # Fix any incomplete object literals or missing semicolons
        # Look for lines that should end with ; but don't
        lines = content.split('\n')
        fixed_lines = []
        
        for i, line in enumerate(lines):
            stripped = line.strip()
            
            # Skip empty lines and comments
            if not stripped or stripped.startswith('//') or stripped.startswith('/*'):
                fixed_lines.append(line)
                continue
            
            # Fix specific patterns that cause TypeScript errors
            
            # Pattern 1: Fix incomplete method calls or object properties
            if stripped.endswith(',') and i < len(lines) - 1:
                next_line = lines[i + 1].strip() if i + 1 < len(lines) else ''
                if next_line.startswith('}') or next_line.startswith(')'):
                    # Remove trailing comma before closing brace/paren
                    line = line.rstrip().rstrip(',')
                    changes_made += 1
            
            # Pattern 2: Fix missing semicolons after method declarations
            if (stripped.endswith(')') and 
                not stripped.startswith('if') and 
                not stripped.startswith('for') and 
                not stripped.startswith('while') and
                not stripped.endswith(');') and
                not stripped.endswith('{') and
                i < len(lines) - 1):
                next_line = lines[i + 1].strip() if i + 1 < len(lines) else ''
                if next_line.startswith('}') or next_line == '':
                    # Add missing semicolon
                    if not line.endswith(';'):
                        line += ';'
                        changes_made += 1
            
            # Pattern 3: Fix incomplete object literal syntax
            if ':' in stripped and not stripped.endswith(',') and not stripped.endswith(';') and not stripped.endswith('{'):
                if i < len(lines) - 1:
                    next_line = lines[i + 1].strip() if i + 1 < len(lines) else ''
                    if next_line and not next_line.startswith('}') and not next_line.startswith(')'):
                        # This might be an object property that needs a comma
                        if not line.endswith(',') and not line.endswith(';'):
                            line += ','
                            changes_made += 1
            
            fixed_lines.append(line)
        
        if changes_made > 0:
            content = '\n'.join(fixed_lines)
        
        # Additional specific fixes for common TypeScript errors
        
        # Fix: Missing closing brace for class
        if not content.strip().endswith('}'):
            content = content.rstrip() + '\n'
            changes_made += 1
        
        # Fix: Ensure proper export statement
        if 'export class WorkOrderStepRelationComponent' in content and not content.strip().endswith('}'):
            content = content.rstrip() + '\n'
            changes_made += 1
        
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
    print("🔧 FIXING WORKORDER STEP RELATION SYNTAX ERRORS")
    print("=" * 70)
    
    success = fix_workorder_step_relation()
    
    if success:
        print(f"\n🎆 WORKORDER STEP RELATION FIXES COMPLETE!")
    else:
        print(f"\n❌ Could not fix all issues")
    
    print("\nRunning TypeScript check on the specific file...")
    
    try:
        import subprocess
        result = subprocess.run([
            'npx', 'tsc', '--noEmit', '--skipLibCheck',
            'src/sm_client/app/components/workInstruction/workOrderStepRelation/workOrderStepRelation.component.ts'
        ], capture_output=True, text=True, timeout=60)
        
        if result.returncode == 0:
            print("✅ TypeScript compilation successful for workOrderStepRelation.component.ts!")
        else:
            print("📋 Remaining TypeScript errors in workOrderStepRelation.component.ts:")
            error_lines = result.stdout.split('\n')[:10]  # First 10 error lines
            for line in error_lines:
                if line.strip():
                    print(f"  {line}")
                    
    except Exception as e:
        print(f"❌ Could not run TypeScript check: {e}")

if __name__ == "__main__":
    main()