#!/usr/bin/env python3

import os
import re
import glob

def fix_router_navigate_remaining_issues(file_path):
    """Fix remaining router.navigate syntax issues."""
    print(f"Processing: {file_path}")
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Fix pattern: router.navigate([...]), { queryParams: {...} });
        # Should be: router.navigate([...], { queryParams: {...} });
        pattern1 = r'(router\.navigate\(\[[^\]]+\])\),\s*(\{\s*queryParams\s*:\s*\{[^}]*\}\s*\});'
        content = re.sub(pattern1, r'\1, \2', content)
        
        # Fix pattern: router.navigate([...]), { queryParams: {} });
        # Should be: router.navigate([...], { queryParams: {} });
        pattern2 = r'(router\.navigate\(\[[^\]]+\])\),\s*(\{\s*queryParams\s*:\s*\{\s*\}\s*\});'
        content = re.sub(pattern2, r'\1, \2', content)
        
        # Fix pattern: router.navigate([...]), {});
        # Should be: router.navigate([...], {});
        pattern3 = r'(router\.navigate\(\[[^\]]+\])\),\s*(\{\s*\});'
        content = re.sub(pattern3, r'\1, \2', content)
        
        # Fix pattern where there are malformed router.navigate with extra comma and object
        # router.navigate([...], { queryParams: {...}, { "inherit": false } });
        # Should be: router.navigate([...], { queryParams: {...} });
        pattern4 = r'(router\.navigate\(\[[^\]]+\],\s*\{\s*queryParams\s*:\s*\{[^}]*\})\s*,\s*\{\s*[^}]*\}\s*\);'
        content = re.sub(pattern4, r'\1 });', content)
        
        # Write back if changed
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"  ✓ Fixed {file_path}")
            return True
        else:
            print(f"  - No changes needed in {file_path}")
            return False
            
    except Exception as e:
        print(f"  ✗ Error processing {file_path}: {e}")
        return False

def main():
    """Fix all TypeScript files in the src directory."""
    src_dir = "src"
    if not os.path.exists(src_dir):
        print(f"Error: {src_dir} directory not found")
        return
    
    # Find all TypeScript files
    ts_files = glob.glob(os.path.join(src_dir, "**", "*.ts"), recursive=True)
    
    print(f"Found {len(ts_files)} TypeScript files")
    
    fixed_count = 0
    for file_path in ts_files:
        if fix_router_navigate_remaining_issues(file_path):
            fixed_count += 1
    
    print(f"\nSummary: Fixed {fixed_count} out of {len(ts_files)} files")

if __name__ == "__main__":
    main()