#!/usr/bin/env python3
"""
Direct approach to fix the most common syntax error patterns
Based on the errors we've seen repeatedly in the codebase
"""

import os
import re
import subprocess
from collections import defaultdict

def analyze_current_errors():
    """Get current TypeScript errors and identify patterns"""
    try:
        result = subprocess.run(
            ['npx', 'tsc', '--noEmit', '--skipLibCheck'], 
            cwd='/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client',
            capture_output=True, 
            text=True
        )
        
        error_lines = [line for line in result.stderr.split('\n') if 'error TS' in line]
        
        # Categorize by error type
        error_types = defaultdict(int)
        file_errors = defaultdict(int)
        
        for line in error_lines:
            # Extract error code
            match = re.search(r'error (TS\d+):', line)
            if match:
                error_code = match.group(1)
                error_types[error_code] += 1
            
            # Extract file name
            file_match = re.search(r'src/[^(]+', line)
            if file_match:
                file_name = file_match.group(0)
                file_errors[file_name] += 1
        
        return len(error_lines), error_types, file_errors
    
    except Exception as e:
        print(f"❌ Error analyzing: {e}")
        return 0, {}, {}

def fix_semicolon_comma_errors():
    """Fix the common ,; pattern across all TypeScript files"""
    fixes_applied = 0
    
    # Find all TypeScript files
    for root, dirs, files in os.walk('/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src'):
        for file in files:
            if file.endswith('.component.ts') or file.endswith('.service.ts'):
                file_path = os.path.join(root, file)
                
                try:
                    with open(file_path, 'r', encoding='utf-8') as f:
                        content = f.read()
                    
                    original_content = content
                    
                    # Fix semicolon after comma pattern
                    comma_semicolon_count = content.count(',;')
                    content = re.sub(r',;', ',', content)
                    
                    # Fix other common patterns
                    content = re.sub(r';;+', ';', content)  # Multiple semicolons
                    content = re.sub(r',\s*,', ',', content)  # Double commas
                    
                    if content != original_content:
                        with open(file_path, 'w', encoding='utf-8') as f:
                            f.write(content)
                        
                        if comma_semicolon_count > 0:
                            fixes_applied += comma_semicolon_count
                            print(f"✅ Fixed {comma_semicolon_count} comma-semicolon errors in {os.path.basename(file_path)}")
                
                except Exception as e:
                    continue
    
    return fixes_applied

def fix_specific_error_patterns():
    """Fix specific patterns we've identified from the error analysis"""
    patterns_fixed = 0
    
    # Common problematic patterns we've seen
    fix_patterns = [
        # Fix comment syntax errors
        (r'^(\s*)/ ([A-Za-z0-9_$])', r'\1// \2'),
        (r'^(\s*)/([A-Za-z0-9_$@#%])', r'\1//\2'),
        
        # Fix trailing commas in wrong places
        (r',\s*\)', ')'),
        (r',\s*\]', ']'),
        (r',\s*\}', '}'),
        
        # Fix missing semicolons at obvious places
        (r'(\w|\))\s*\n(\s*)(return|if|for|while)', r'\1;\n\2\3'),
        
        # Fix object literal syntax
        (r'"([^"]+)"\s*;\s*$', r'"\1"'),  # Replace semicolon at end of property with nothing
        
        # Fix array/object closing brackets
        (r',\s*\n\s*\}', '\n}'),
        (r',\s*\n\s*\]', '\n]'),
    ]
    
    for root, dirs, files in os.walk('/Users/shakunvohra/IdeaProjects/TIPGit/TIP/code/client/src'):
        for file in files:
            if file.endswith('.component.ts'):
                file_path = os.path.join(root, file)
                
                try:
                    with open(file_path, 'r', encoding='utf-8') as f:
                        content = f.read()
                    
                    original_content = content
                    
                    for pattern, replacement in fix_patterns:
                        content = re.sub(pattern, replacement, content, flags=re.MULTILINE)
                    
                    if content != original_content:
                        with open(file_path, 'w', encoding='utf-8') as f:
                            f.write(content)
                        patterns_fixed += 1
                
                except Exception as e:
                    continue
    
    return patterns_fixed

def main():
    print("🔍 Analyzing current TypeScript errors...")
    
    # Get initial state
    initial_count, error_types, top_files = analyze_current_errors()
    print(f"📊 Initial error count: {initial_count}")
    
    print(f"\n🔧 Top error types:")
    for error_type, count in sorted(error_types.items(), key=lambda x: x[1], reverse=True)[:10]:
        print(f"  {error_type}: {count} errors")
    
    print(f"\n🎯 Files with most errors:")
    for file_name, count in sorted(top_files.items(), key=lambda x: x[1], reverse=True)[:10]:
        print(f"  {os.path.basename(file_name)}: {count} errors")
    
    print(f"\n🔧 Fixing semicolon-comma errors...")
    semicolon_fixes = fix_semicolon_comma_errors()
    print(f"✅ Fixed {semicolon_fixes} semicolon-comma errors")
    
    print(f"\n🔧 Fixing specific error patterns...")
    pattern_fixes = fix_specific_error_patterns()
    print(f"✅ Applied pattern fixes to {pattern_fixes} files")
    
    # Get final state
    print(f"\n📊 Checking final error count...")
    final_count, _, _ = analyze_current_errors()
    reduction = initial_count - final_count
    
    print(f"🎯 Final error count: {final_count}")
    print(f"🎆 Errors reduced: {reduction} ({reduction/initial_count*100:.1f}% reduction)")

if __name__ == "__main__":
    main()