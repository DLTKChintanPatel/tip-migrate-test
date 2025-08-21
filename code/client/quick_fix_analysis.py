#!/usr/bin/env python3

import os
import re
import json

def analyze_captured_errors():
    """Analyze the captured TypeScript errors and categorize them for quick fixes"""
    
    # Read the captured errors
    with open('ts_errors.txt', 'r') as f:
        error_lines = f.readlines()
    
    # Parse errors
    errors = []
    for line in error_lines:
        line = line.strip()
        if 'error TS' in line and ':' in line:
            # Parse error line format: file(line,col): error TSxxxx: message
            match = re.match(r'^([^(]+)\((\d+),(\d+)\):\s*(error\s+TS\d+):\s*(.+)$', line)
            if match:
                file_path, line_num, col_num, error_code, message = match.groups()
                errors.append({
                    'file': file_path,
                    'line': int(line_num),
                    'column': int(col_num),
                    'error_code': error_code,
                    'message': message
                })
    
    print(f"📊 Analyzing {len(errors)} TypeScript errors...")
    
    # Categorize errors
    categories = {
        'missing_exports': [],
        'missing_imports': [],
        'cannot_find_name': [],
        'property_not_exist': [],
        'always_truthy': [],
        'typo_suggestions': [],
        'other': []
    }
    
    for error in errors:
        msg = error['message']
        
        if 'has no exported member' in msg:
            categories['missing_exports'].append(error)
        elif 'Cannot find module' in msg:
            categories['missing_imports'].append(error)
        elif 'Cannot find name' in msg:
            categories['cannot_find_name'].append(error)
        elif 'Property' in msg and 'does not exist' in msg:
            categories['property_not_exist'].append(error)
        elif 'This kind of expression is always truthy' in msg:
            categories['always_truthy'].append(error)
        elif 'Did you mean' in msg:
            categories['typo_suggestions'].append(error)
        else:
            categories['other'].append(error)
    
    print("\n📋 ERROR CATEGORIES")
    print("=" * 50)
    
    for category, error_list in categories.items():
        if error_list:
            print(f"{category.upper().replace('_', ' ')}: {len(error_list)} errors")
    
    # Analyze patterns for quick fixes
    print("\n🚀 QUICK FIX OPPORTUNITIES")
    print("=" * 50)
    
    # 1. Typo suggestions (easiest fixes)
    if categories['typo_suggestions']:
        print(f"\n1. TYPO FIXES ({len(categories['typo_suggestions'])} cases) - EASIEST:")
        for error in categories['typo_suggestions'][:10]:
            typo_match = re.search(r"Did you mean '([^']+)'", error['message'])
            if typo_match:
                suggested_fix = typo_match.group(1)
                print(f"   📁 {error['file']}:{error['line']}")
                print(f"   ❌ {error['message']}")
                print(f"   ✅ Replace with: {suggested_fix}")
                print()
    
    # 2. Missing exports pattern analysis
    if categories['missing_exports']:
        print(f"\n2. MISSING EXPORTS ({len(categories['missing_exports'])} cases):")
        
        # Group by module patterns
        module_patterns = {}
        for error in categories['missing_exports']:
            match = re.search(r"'([^']+)' has no exported member '([^']+)'", error['message'])
            if match:
                module_path, member = match.groups()
                if module_path not in module_patterns:
                    module_patterns[module_path] = []
                module_patterns[module_path].append({
                    'member': member,
                    'file': error['file'],
                    'line': error['line']
                })
        
        # Show top patterns
        sorted_modules = sorted(module_patterns.items(), key=lambda x: len(x[1]), reverse=True)
        for module_path, members in sorted_modules[:5]:
            print(f"   📦 Module: {module_path} ({len(members)} missing exports)")
            for member_info in members[:3]:
                print(f"      • {member_info['member']} (needed by {member_info['file']}:{member_info['line']})")
            if len(members) > 3:
                print(f"      • ... and {len(members)-3} more")
            print()
    
    # 3. Cannot find name - often missing imports
    if categories['cannot_find_name']:
        print(f"\n3. MISSING NAMES/IMPORTS ({len(categories['cannot_find_name'])} cases):")
        
        name_patterns = {}
        for error in categories['cannot_find_name']:
            match = re.search(r"Cannot find name '([^']+)'", error['message'])
            if match:
                name = match.group(1)
                if name not in name_patterns:
                    name_patterns[name] = []
                name_patterns[name].append(error)
        
        sorted_names = sorted(name_patterns.items(), key=lambda x: len(x[1]), reverse=True)
        for name, error_list in sorted_names[:5]:
            print(f"   🔍 Missing: {name} ({len(error_list)} files)")
            for err in error_list[:2]:
                print(f"      • {err['file']}:{err['line']}")
            if len(error_list) > 2:
                print(f"      • ... and {len(error_list)-2} more files")
            print()
    
    # 4. Always truthy expressions - simple fixes
    if categories['always_truthy']:
        print(f"\n4. ALWAYS TRUTHY EXPRESSIONS ({len(categories['always_truthy'])} cases) - SIMPLE FIXES:")
        for error in categories['always_truthy'][:5]:
            print(f"   📁 {error['file']}:{error['line']}")
            print(f"   ❌ {error['message']}")
            print(f"   ✅ Review condition logic")
            print()
    
    # Generate fix scripts
    print("\n🔧 SUGGESTED FIXING APPROACH")
    print("=" * 50)
    
    print("1. Start with TYPO FIXES (automated)")
    print("2. Fix MISSING IMPORTS for common names")
    print("3. Fix ALWAYS TRUTHY expressions")
    print("4. Address MISSING EXPORTS by checking Angular 18")
    print("5. Handle remaining edge cases")
    
    return categories

def generate_typo_fixes(typo_errors):
    """Generate automated fixes for typo suggestions"""
    
    fixes_script = []
    
    for error in typo_errors:
        typo_match = re.search(r"Did you mean '([^']+)'", error['message'])
        if typo_match:
            suggested_fix = typo_match.group(1)
            
            # Extract the incorrect name from the error message
            if 'has no exported member' in error['message']:
                member_match = re.search(r"has no exported member '([^']+)'", error['message'])
                if member_match:
                    incorrect_name = member_match.group(1)
                    fixes_script.append({
                        'file': error['file'],
                        'line': error['line'],
                        'find': incorrect_name,
                        'replace': suggested_fix,
                        'type': 'export_member'
                    })
            elif 'has no exported member named' in error['message']:
                member_match = re.search(r'has no exported member named \'([^\']+)\'', error['message'])
                if member_match:
                    incorrect_name = member_match.group(1)
                    fixes_script.append({
                        'file': error['file'],
                        'line': error['line'],
                        'find': incorrect_name,
                        'replace': suggested_fix,
                        'type': 'export_member_named'
                    })
    
    return fixes_script

def main():
    if not os.path.exists('ts_errors.txt'):
        print("❌ ts_errors.txt not found. Run the TypeScript compiler first.")
        return
    
    categories = analyze_captured_errors()
    
    # Generate typo fixes
    if categories['typo_suggestions']:
        typo_fixes = generate_typo_fixes(categories['typo_suggestions'])
        
        print(f"\n🔨 GENERATING TYPO FIX SCRIPT ({len(typo_fixes)} fixes)...")
        
        with open('typo_fixes.py', 'w') as f:
            f.write('''#!/usr/bin/env python3

import os
import re

def apply_typo_fixes():
    """Apply automated typo fixes based on TypeScript suggestions"""
    
    fixes = [
''')
            
            for fix in typo_fixes:
                f.write(f"        {repr(fix)},\n")
            
            f.write('''    ]
    
    print(f"Applying {len(fixes)} typo fixes...")
    
    files_modified = 0
    
    for fix in fixes:
        try:
            with open(fix['file'], 'r', encoding='utf-8') as file:
                content = file.read()
            
            original_content = content
            
            if fix['type'] == 'export_member' or fix['type'] == 'export_member_named':
                # Replace in import statements
                pattern = rf"\\b{re.escape(fix['find'])}\\b"
                content = re.sub(pattern, fix['replace'], content)
            
            if content != original_content:
                with open(fix['file'], 'w', encoding='utf-8') as file:
                    file.write(content)
                
                files_modified += 1
                print(f"Fixed: {fix['file']} - {fix['find']} -> {fix['replace']}")
        
        except Exception as e:
            print(f"Error fixing {fix['file']}: {e}")
    
    print(f"\\nFixed {files_modified} files with typo corrections!")

if __name__ == "__main__":
    apply_typo_fixes()
''')
        
        print(f"✅ Typo fix script saved as 'typo_fixes.py'")
        print("   Run: python3 typo_fixes.py")
    
    # Save analysis results
    with open('error_analysis.json', 'w') as f:
        json.dump(categories, f, indent=2)
    
    print(f"\n✅ Analysis complete!")
    print(f"📊 Categories saved to: error_analysis.json")

if __name__ == "__main__":
    main()