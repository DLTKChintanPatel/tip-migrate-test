#!/usr/bin/env python3
"""
Analyze Angular 18 vs Angular 20 module patterns to ensure safe migration
"""

import os
import re
import glob
from pathlib import Path

def read_file_safe(file_path):
    """Safely read file content"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            return f.read()
    except:
        return None

def extract_module_info(content, file_path):
    """Extract module configuration info"""
    if not content:
        return None
        
    info = {
        'file': file_path,
        'has_uirouter': 'UIRouterModule' in content,
        'has_router': 'RouterModule' in content,
        'declarations': [],
        'imports': [],
        'exports': [],
        'has_router_outlet_component': False
    }
    
    # Check if any component in this module uses router-outlet
    file_dir = os.path.dirname(file_path)
    for html_file in glob.glob(f"{file_dir}/**/*.html", recursive=True):
        html_content = read_file_safe(html_file)
        if html_content and '<router-outlet>' in html_content:
            info['has_router_outlet_component'] = True
            break
    
    # Extract declarations
    decl_match = re.search(r'declarations:\s*\[(.*?)\]', content, re.DOTALL)
    if decl_match:
        decl_content = decl_match.group(1)
        # Simple extraction - could be improved
        declarations = [d.strip() for d in decl_content.split(',') if d.strip() and not d.strip().startswith('//')]
        info['declarations'] = [d for d in declarations if d and d != '']
    
    # Extract imports
    imports_match = re.search(r'imports:\s*\[(.*?)\]', content, re.DOTALL)
    if imports_match:
        imports_content = imports_match.group(1)
        imports = [i.strip() for i in imports_content.split(',') if i.strip() and not i.strip().startswith('//')]
        info['imports'] = [i for i in imports if i and i != '']
    
    return info

def compare_angular_versions():
    """Compare Angular 18 vs 20 module patterns"""
    
    angular18_path = "/Users/shakunvohra/IdeaProjects/TIP/code/client/src/sm_client/app"
    angular20_path = "src/sm_client/app"
    
    print("=== ANGULAR 18 vs 20 MODULE ANALYSIS ===\n")
    
    # Find all module files in Angular 20
    ng20_modules = glob.glob(f"{angular20_path}/**/*.module.ts", recursive=True)
    
    issues_found = []
    router_outlet_issues = []
    
    for ng20_module in ng20_modules[:10]:  # Analyze first 10 for now
        # Get relative path
        rel_path = ng20_module.replace(f"{angular20_path}/", "")
        ng18_module = f"{angular18_path}/{rel_path}"
        
        print(f"Analyzing: {rel_path}")
        
        # Read both files
        ng18_content = read_file_safe(ng18_module)
        ng20_content = read_file_safe(ng20_module)
        
        if not ng18_content or not ng20_content:
            print(f"  ❌ Could not read files")
            continue
            
        # Extract info
        ng18_info = extract_module_info(ng18_content, ng18_module)
        ng20_info = extract_module_info(ng20_content, ng20_module)
        
        if not ng18_info or not ng20_info:
            print(f"  ❌ Could not parse module info")
            continue
            
        # Compare patterns
        print(f"  Angular 18: UIRouter={ng18_info['has_uirouter']}, Declarations={len(ng18_info['declarations'])}")
        print(f"  Angular 20: Router={ng20_info['has_router']}, Declarations={len(ng20_info['declarations'])}")
        
        # Check for issues
        if ng20_info['has_router_outlet_component']:
            if not ng20_info['has_router']:
                router_outlet_issues.append({
                    'module': rel_path,
                    'issue': 'Uses router-outlet but missing RouterModule import'
                })
                print(f"  🚨 ISSUE: Uses router-outlet but missing RouterModule")
                
            if len(ng20_info['declarations']) == 0:
                router_outlet_issues.append({
                    'module': rel_path, 
                    'issue': 'Uses router-outlet but no component declarations'
                })
                print(f"  🚨 ISSUE: Uses router-outlet but no declarations")
        
        # Check declaration changes
        if len(ng18_info['declarations']) > len(ng20_info['declarations']):
            issues_found.append({
                'module': rel_path,
                'issue': f"Lost declarations: {ng18_info['declarations']} -> {ng20_info['declarations']}"
            })
            print(f"  ⚠️  Lost declarations")
            
        print()
    
    # Summary
    print("=== SUMMARY ===")
    print(f"Router-outlet issues found: {len(router_outlet_issues)}")
    for issue in router_outlet_issues:
        print(f"  - {issue['module']}: {issue['issue']}")
        
    print(f"\nDeclaration issues found: {len(issues_found)}")
    for issue in issues_found:
        print(f"  - {issue['module']}: {issue['issue']}")
    
    return router_outlet_issues, issues_found

if __name__ == "__main__":
    compare_angular_versions()