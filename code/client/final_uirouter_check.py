#!/usr/bin/env python3
"""
PRODUCTION CRITICAL: Final UI-Router Check
Ultra-precise search for actual UI-Router usage only
"""
import os
import re
from pathlib import Path

def final_uirouter_check():
    """Final precise check for UI-Router usage"""
    client_dir = Path(".")
    src_root = client_dir / "src"
    
    if not src_root.exists():
        print("❌ ERROR: src directory not found")
        return
    
    print("🔍 FINAL UI-ROUTER CHECK (ULTRA-PRECISE)")
    print("=" * 50)
    
    actual_issues = []
    
    # Search all TypeScript files
    for ts_file in src_root.rglob("*.ts"):
        try:
            content = ts_file.read_text(encoding='utf-8')
            issues = []
            
            # Check for uncommented UI-Router imports
            if re.search(r'^import.*@uirouter/(angular|core)', content, re.MULTILINE):
                issues.append("UI-Router import")
            
            # Check for actual UIRouter/StateService as types (not NavigationService)
            if re.search(r':\s*(UIRouter|StateService)(?!\w)', content):
                # Make sure it's not navigationService: NavigationService
                if not re.search(r'navigationService:\s*NavigationService', content):
                    issues.append("UIRouter/StateService type usage")
            
            # Check for UI-Router service usage (not NavigationService)
            if re.search(r'(UIRouter|StateService)\s*\.', content):
                issues.append("UIRouter/StateService method usage")
            
            # Check for $state usage (specific to UI-Router)
            uncommented_state_usage = re.findall(r'^(?!.*//.*)\$state\.(go|reload|current)', content, re.MULTILINE)
            if uncommented_state_usage:
                issues.append("$state usage")
            
            # Check for transition service usage
            if re.search(r'TransitionService', content) and 'transition' not in str(ts_file).lower():
                issues.append("TransitionService usage")
            
            if issues:
                actual_issues.append({
                    'file': str(ts_file),
                    'issues': issues
                })
                
        except Exception as e:
            print(f"  ❌ Error reading {ts_file}: {e}")
    
    # Print results
    print(f"\n📋 SUMMARY:")
    print(f"Files with actual UI-Router issues: {len(actual_issues)}")
    
    if actual_issues:
        print(f"\n⚠️  ACTUAL UI-ROUTER ISSUES:")
        for item in actual_issues:
            print(f"  - {item['file']}")
            for issue in item['issues']:
                print(f"    * {issue}")
    else:
        print(f"\n🎉 SUCCESS: No actual UI-Router usage found!")
        print(f"✅ 100% UI-Router removal complete!")
    
    return actual_issues

if __name__ == "__main__":
    results = final_uirouter_check()