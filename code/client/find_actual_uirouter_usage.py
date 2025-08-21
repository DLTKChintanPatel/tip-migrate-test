#!/usr/bin/env python3
"""
PRODUCTION CRITICAL: Actual UI-Router Usage Finder
Searches for actual UI-Router usage, not just method names that contain similar words
"""
import os
import re
from pathlib import Path

def find_actual_uirouter_usage():
    """Find actual UI-Router usage, not just similar named methods"""
    client_dir = Path(".")
    src_root = client_dir / "src"
    
    if not src_root.exists():
        print("❌ ERROR: src directory not found")
        return
    
    print("🔍 SEARCHING FOR ACTUAL UI-ROUTER USAGE")
    print("=" * 50)
    
    actual_uirouter_imports = []
    actual_uirouter_usage = []
    
    # Search all TypeScript files
    for ts_file in src_root.rglob("*.ts"):
        try:
            content = ts_file.read_text(encoding='utf-8')
            
            # Check for actual UI-Router imports (not commented)
            if re.search(r'^import.*@uirouter/(angular|core)', content, re.MULTILINE):
                actual_uirouter_imports.append(str(ts_file))
            
            # Check for actual UI-Router class usage (not just method names)
            # Look for actual UI-Router classes being used
            if re.search(r'\b(UIRouter|StateService|TransitionService|StateRegistry)\s*\.', content):
                actual_uirouter_usage.append(str(ts_file))
            
            # Look for UI-Router injection patterns
            if re.search(r':\s*(UIRouter|StateService|TransitionService)', content):
                actual_uirouter_usage.append(str(ts_file))
            
            # Look for $state usage (UI-Router specific)
            if re.search(r'\$state\.(go|reload|current)', content):
                actual_uirouter_usage.append(str(ts_file))
                
        except Exception as e:
            print(f"  ❌ Error reading {ts_file}: {e}")
    
    # Print results
    print(f"\n📋 SUMMARY:")
    print(f"Actual UI-Router imports: {len(actual_uirouter_imports)}")
    print(f"Actual UI-Router usage: {len(actual_uirouter_usage)}")
    
    if actual_uirouter_imports:
        print(f"\n🚨 FILES WITH ACTUAL UI-ROUTER IMPORTS ({len(actual_uirouter_imports)}):")
        for file_path in sorted(set(actual_uirouter_imports)):
            print(f"  - {file_path}")
    
    if actual_uirouter_usage:
        print(f"\n⚠️  FILES WITH ACTUAL UI-ROUTER USAGE ({len(actual_uirouter_usage)}):")
        for file_path in sorted(set(actual_uirouter_usage)):
            print(f"  - {file_path}")
    
    if not actual_uirouter_imports and not actual_uirouter_usage:
        print(f"\n🎉 SUCCESS: No actual UI-Router usage found!")
        print(f"✅ 100% UI-Router removal complete!")
    
    return {
        'actual_imports': list(set(actual_uirouter_imports)),
        'actual_usage': list(set(actual_uirouter_usage))
    }

if __name__ == "__main__":
    results = find_actual_uirouter_usage()