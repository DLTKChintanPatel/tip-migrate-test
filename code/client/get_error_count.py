#!/usr/bin/env python3
import subprocess
import sys

result = subprocess.run(['npx', 'tsc', '--noEmit', '--skipLibCheck'], 
                       capture_output=True, text=True, cwd='.')

if result.returncode != 0 and result.stderr:
    lines = result.stderr.strip().split('\n')
    error_lines = [line for line in lines if ': error ' in line]
    print(f"Found {len(error_lines)} errors in TypeScript compilation")
    if len(error_lines) > 20:
        print(f"First 20 errors:")
        for line in error_lines[:20]:
            print(f"  {line}")
else:
    print("TypeScript compilation successful - 0 errors!")