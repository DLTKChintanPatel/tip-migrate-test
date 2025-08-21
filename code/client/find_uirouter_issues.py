#!/usr/bin/env python3
"""
PRODUCTION CRITICAL: UI-Router Issue Finder
Searches for all remaining UI-Router references and NavigationService issues
"""
import os
import re
from pathlib import Path

def find_uirouter_issues():
    """Find all remaining UI-Router issues"""
    client_dir = Path(".")
    src_root = client_dir / "src"
    
    if not src_root.exists():
        print("❌ ERROR: src directory not found")
        return
    
    print("🔍 SEARCHING FOR UI-ROUTER ISSUES")
    print("=" * 50)
    
    uirouter_imports = []
    uirouter_usage = []
    missing_navigation_service = []
    navigation_service_usage_without_import = []
    
    # Search all TypeScript files
    for ts_file in src_root.rglob("*.ts"):
        try:
            content = ts_file.read_text(encoding='utf-8')
            
            # Check for UI-Router imports
            if '@uirouter/angular' in content or '@uirouter/core' in content:
                uirouter_imports.append(str(ts_file))
            
            # Check for UI-Router usage (UIRouter, StateService, etc.)
            if re.search(r'\b(UIRouter|StateService|Transition|StateDeclaration)\b', content):
                uirouter_usage.append(str(ts_file))
            
            # Check for NavigationService usage without import
            if 'NavigationService' in content:
                if 'import' in content and 'NavigationService' in content:
                    # Check if import is present
                    if not re.search(r"import.*NavigationService.*from.*navigation\.service", content):
                        navigation_service_usage_without_import.append(str(ts_file))
                else:
                    navigation_service_usage_without_import.append(str(ts_file))
            
        except Exception as e:
            print(f"  ❌ Error reading {ts_file}: {e}")
    
    # Print results
    print(f"\n📋 SUMMARY:")
    print(f"UI-Router imports found: {len(uirouter_imports)}")
    print(f"UI-Router usage found: {len(uirouter_usage)}")
    print(f"NavigationService issues: {len(navigation_service_usage_without_import)}")
    
    if uirouter_imports:
        print(f"\n🚨 FILES WITH UI-ROUTER IMPORTS ({len(uirouter_imports)}):")
        for file_path in sorted(set(uirouter_imports)):
            print(f"  - {file_path}")
    
    if uirouter_usage:
        print(f"\n⚠️  FILES WITH UI-ROUTER USAGE ({len(uirouter_usage)}):")
        for file_path in sorted(set(uirouter_usage)):
            print(f"  - {file_path}")
    
    if navigation_service_usage_without_import:
        print(f"\n🔧 FILES NEEDING NAVIGATIONSERVICE IMPORT ({len(navigation_service_usage_without_import)}):")
        for file_path in sorted(set(navigation_service_usage_without_import)):
            print(f"  - {file_path}")
    
    # Return data for further processing
    return {
        'uirouter_imports': list(set(uirouter_imports)),
        'uirouter_usage': list(set(uirouter_usage)),
        'navigation_service_issues': list(set(navigation_service_usage_without_import))
    }

if __name__ == "__main__":
    issues = find_uirouter_issues()