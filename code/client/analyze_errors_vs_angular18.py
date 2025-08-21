#!/usr/bin/env python3

import os
import re
import subprocess
import json
from pathlib import Path

def get_current_typescript_errors():
    """Get current TypeScript compilation errors"""
    try:
        result = subprocess.run(
            ['npx', 'tsc', '--noEmit', '--project', 'tsconfig.json'],
            capture_output=True,
            text=True,
            cwd='.',
            timeout=120
        )
        
        errors = []
        for line in result.stderr.split('\n'):
            if 'error TS' in line and ':' in line:
                # Parse error line format: file(line,col): error TSxxxx: message
                match = re.match(r'^([^(]+)\((\d+),(\d+)\):\s*(error\s+TS\d+):\s*(.+)$', line.strip())
                if match:
                    file_path, line_num, col_num, error_code, message = match.groups()
                    errors.append({
                        'file': file_path,
                        'line': int(line_num),
                        'column': int(col_num),
                        'error_code': error_code,
                        'message': message
                    })
        
        return errors
    except Exception as e:
        print(f"Error running TypeScript compiler: {e}")
        return []

def find_angular18_equivalent(angular20_file_path, angular18_base_path):
    """Find the equivalent file in Angular 18 codebase"""
    # Remove the current base path and construct Angular 18 path
    relative_path = angular20_file_path
    if relative_path.startswith('./'):
        relative_path = relative_path[2:]
    if relative_path.startswith('src/'):
        relative_path = relative_path[4:]
    
    angular18_file = os.path.join(angular18_base_path, relative_path)
    
    # Check if file exists
    if os.path.exists(angular18_file):
        return angular18_file
    
    # Try without src/ prefix if it was there
    if 'src/' in angular20_file_path:
        alt_path = os.path.join(angular18_base_path, angular20_file_path.replace('src/', ''))
        if os.path.exists(alt_path):
            return alt_path
    
    return None

def compare_files_for_error(error, angular18_base_path):
    """Compare Angular 20 error file with Angular 18 equivalent"""
    angular18_file = find_angular18_equivalent(error['file'], angular18_base_path)
    
    if not angular18_file:
        return {
            'angular18_exists': False,
            'suggestion': f"File doesn't exist in Angular 18: {error['file']}"
        }
    
    try:
        # Read both files
        with open(error['file'], 'r', encoding='utf-8', errors='ignore') as f:
            angular20_content = f.read()
        
        with open(angular18_file, 'r', encoding='utf-8', errors='ignore') as f:
            angular18_content = f.read()
        
        # Analyze the specific line with error
        angular20_lines = angular20_content.split('\n')
        angular18_lines = angular18_content.split('\n')
        
        error_line_idx = error['line'] - 1
        suggestion = ""
        
        if error_line_idx < len(angular20_lines):
            error_line = angular20_lines[error_line_idx]
            
            # Look for the corresponding line in Angular 18
            if error_line_idx < len(angular18_lines):
                angular18_line = angular18_lines[error_line_idx]
                
                # Check for common patterns
                if 'has no exported member' in error['message']:
                    # Extract the problematic import/export
                    import_match = re.search(r"'([^']+)' has no exported member '([^']+)'", error['message'])
                    if import_match:
                        module_name, member_name = import_match.groups()
                        
                        # Look for how it's handled in Angular 18
                        angular18_import_pattern = re.search(rf'import.*{re.escape(member_name)}.*from.*[\'"]([^\'"]+)[\'"]', angular18_content, re.MULTILINE)
                        if angular18_import_pattern:
                            suggestion = f"Angular 18 imports '{member_name}' from '{angular18_import_pattern.group(1)}'"
                        else:
                            # Check if it's defined locally in Angular 18
                            if f"export.*{member_name}" in angular18_content or f"class {member_name}" in angular18_content:
                                suggestion = f"'{member_name}' is defined locally in Angular 18, may need to be exported or imported differently"
                
                elif 'Cannot find module' in error['message']:
                    module_match = re.search(r"Cannot find module '([^']+)'", error['message'])
                    if module_match:
                        missing_module = module_match.group(1)
                        # Check if Angular 18 has a different import path
                        angular18_imports = re.findall(r'import.*from\s+[\'"]([^\'"]+)[\'"]', angular18_content)
                        similar_imports = [imp for imp in angular18_imports if missing_module.split('/')[-1] in imp]
                        if similar_imports:
                            suggestion = f"Angular 18 uses: {', '.join(similar_imports)}"
                
                elif 'Cannot find name' in error['message']:
                    name_match = re.search(r"Cannot find name '([^']+)'", error['message'])
                    if name_match:
                        missing_name = name_match.group(1)
                        # Check how it's handled in Angular 18
                        if missing_name in angular18_content:
                            # Find the import or declaration
                            import_match = re.search(rf'import.*{re.escape(missing_name)}.*from.*[\'"]([^\'"]+)[\'"]', angular18_content)
                            if import_match:
                                suggestion = f"Angular 18 imports '{missing_name}' from '{import_match.group(1)}'"
                            elif f"const {missing_name}" in angular18_content or f"let {missing_name}" in angular18_content:
                                suggestion = f"'{missing_name}' is declared locally in Angular 18"
                
                return {
                    'angular18_exists': True,
                    'angular18_file': angular18_file,
                    'error_line_angular20': error_line.strip(),
                    'corresponding_line_angular18': angular18_line.strip() if error_line_idx < len(angular18_lines) else "N/A",
                    'suggestion': suggestion or "Lines differ but no specific pattern detected",
                    'lines_match': error_line.strip() == angular18_line.strip()
                }
        
        return {
            'angular18_exists': True,
            'angular18_file': angular18_file,
            'suggestion': "Could not analyze specific error line"
        }
        
    except Exception as e:
        return {
            'angular18_exists': True,
            'angular18_file': angular18_file,
            'suggestion': f"Error reading files: {e}"
        }

def main():
    print("🔍 Analyzing TypeScript errors against Angular 18 codebase...")
    
    # Get current errors
    errors = get_current_typescript_errors()
    print(f"Found {len(errors)} TypeScript errors to analyze")
    
    # Angular 18 base path
    angular18_base_path = "/Users/shakunvohra/IdeaProjects/TIP/code/client/src/sm_client"
    
    if not os.path.exists(angular18_base_path):
        print(f"❌ Angular 18 path not found: {angular18_base_path}")
        return
    
    analysis_results = []
    error_patterns = {}
    
    print("\n📊 Analyzing errors...")
    
    for i, error in enumerate(errors):
        if i % 50 == 0:
            print(f"Progress: {i}/{len(errors)}")
        
        comparison = compare_files_for_error(error, angular18_base_path)
        
        result = {
            'error': error,
            'comparison': comparison
        }
        analysis_results.append(result)
        
        # Track error patterns
        error_code = error['error_code']
        if error_code not in error_patterns:
            error_patterns[error_code] = []
        error_patterns[error_code].append(result)
    
    # Generate summary report
    print("\n📋 ANALYSIS SUMMARY")
    print("=" * 50)
    
    for error_code, pattern_results in sorted(error_patterns.items()):
        print(f"\n{error_code}: {len(pattern_results)} errors")
        
        # Find common suggestions
        suggestions = {}
        angular18_missing = 0
        
        for result in pattern_results:
            if not result['comparison']['angular18_exists']:
                angular18_missing += 1
            else:
                suggestion = result['comparison'].get('suggestion', 'No suggestion')
                if suggestion not in suggestions:
                    suggestions[suggestion] = 0
                suggestions[suggestion] += 1
        
        if angular18_missing > 0:
            print(f"  ❌ {angular18_missing} files don't exist in Angular 18")
        
        print("  🔧 Top suggestions:")
        for suggestion, count in sorted(suggestions.items(), key=lambda x: x[1], reverse=True)[:3]:
            if suggestion != 'No suggestion':
                print(f"     • {suggestion} ({count} cases)")
    
    # Generate actionable fixes
    print("\n🚀 ACTIONABLE FIXES")
    print("=" * 50)
    
    # Group by fix type
    missing_imports = []
    wrong_module_paths = []
    missing_exports = []
    
    for result in analysis_results:
        error = result['error']
        comparison = result['comparison']
        
        if 'has no exported member' in error['message'] and comparison.get('suggestion'):
            missing_exports.append({
                'file': error['file'],
                'message': error['message'],
                'suggestion': comparison['suggestion']
            })
        elif 'Cannot find module' in error['message'] and comparison.get('suggestion'):
            wrong_module_paths.append({
                'file': error['file'],
                'message': error['message'],
                'suggestion': comparison['suggestion']
            })
        elif 'Cannot find name' in error['message'] and comparison.get('suggestion'):
            missing_imports.append({
                'file': error['file'],
                'message': error['message'],
                'suggestion': comparison['suggestion']
            })
    
    if missing_exports:
        print(f"\n1. MISSING EXPORTS ({len(missing_exports)} cases):")
        for fix in missing_exports[:5]:  # Show top 5
            print(f"   📁 {fix['file']}")
            print(f"   ❌ {fix['message']}")
            print(f"   ✅ {fix['suggestion']}")
            print()
    
    if wrong_module_paths:
        print(f"\n2. WRONG MODULE PATHS ({len(wrong_module_paths)} cases):")
        for fix in wrong_module_paths[:5]:  # Show top 5
            print(f"   📁 {fix['file']}")
            print(f"   ❌ {fix['message']}")
            print(f"   ✅ {fix['suggestion']}")
            print()
    
    if missing_imports:
        print(f"\n3. MISSING IMPORTS ({len(missing_imports)} cases):")
        for fix in missing_imports[:5]:  # Show top 5
            print(f"   📁 {fix['file']}")
            print(f"   ❌ {fix['message']}")
            print(f"   ✅ {fix['suggestion']}")
            print()
    
    # Save detailed results
    with open('error_analysis_results.json', 'w') as f:
        json.dump(analysis_results, f, indent=2)
    
    print(f"\n✅ Analysis complete! Detailed results saved to error_analysis_results.json")
    print(f"📊 Total errors analyzed: {len(errors)}")
    print(f"🎯 Ready for systematic fixes!")

if __name__ == "__main__":
    main()