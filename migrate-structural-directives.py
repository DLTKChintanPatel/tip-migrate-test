#!/usr/bin/env python3
"""
Angular Structural Directives to Control Flow Migration Script
Handles simple cases automatically, flags complex cases for manual review
"""

import re
import os
import sys
from pathlib import Path
import argparse

class StructuralDirectiveMigrator:
    def __init__(self):
        self.files_processed = 0
        self.files_modified = 0
        self.complex_cases = []
        self.errors = []
        
    def migrate_simple_ngif(self, content):
        """Migrate simple *ngIf cases"""
        # Pattern: <element *ngIf="condition">content</element>
        pattern = r'<(\w+)([^>]*?)\s*\*ngIf="([^"]+)"([^>]*?)>(.*?)</\1>'
        
        def replace_ngif(match):
            tag = match.group(1)
            attrs_before = match.group(2)
            condition = match.group(3)
            attrs_after = match.group(4)
            content = match.group(5)
            
            return f'@if ({condition}) {{\n  <{tag}{attrs_before}{attrs_after}>{content}</{tag}>\n}}'
        
        return re.sub(pattern, replace_ngif, content, flags=re.DOTALL)
    
    def migrate_simple_ngfor(self, content):
        """Migrate simple *ngFor cases"""
        # Pattern: <element *ngFor="let item of items">content</element>
        pattern = r'<(\w+)([^>]*?)\s*\*ngFor="let\s+(\w+)\s+of\s+([^;"]+)(?:;\s*trackBy:\s*([^;"]+))?(?:;\s*let\s+(\w+)\s*=\s*index)?"([^>]*?)>(.*?)</\1>'
        
        def replace_ngfor(match):
            tag = match.group(1)
            attrs_before = match.group(2) or ''
            item_var = match.group(3)
            collection = match.group(4)
            track_by = match.group(5)
            index_var = match.group(6)
            attrs_after = match.group(7) or ''
            content = match.group(8)
            
            # Build track expression
            if track_by:
                track_expr = f'; track {track_by}({item_var})'
            elif 'id' in content.lower():
                track_expr = f'; track {item_var}.id'
            else:
                track_expr = f'; track {item_var}'
            
            for_line = f'@for ({item_var} of {collection}{track_expr}) {{'
            if index_var:
                for_line = f'@for ({item_var} of {collection}; track {item_var}; let {index_var} = $index) {{'
            
            return f'{for_line}\n  <{tag}{attrs_before}{attrs_after}>{content}</{tag}>\n}}'
        
        return re.sub(pattern, replace_ngfor, content, flags=re.DOTALL)
    
    def migrate_ngif_else(self, content):
        """Migrate *ngIf with else patterns"""
        # Pattern: <element *ngIf="condition; else templateRef">content</element>
        pattern = r'<(\w+)([^>]*?)\s*\*ngIf="([^";]+);\s*else\s+([^"]+)"([^>]*?)>(.*?)</\1>'
        
        def replace_ngif_else(match):
            tag = match.group(1)
            attrs_before = match.group(2)
            condition = match.group(3)
            else_template = match.group(4)
            attrs_after = match.group(5)
            content = match.group(6)
            
            # This is a complex case - flag for manual review
            return match.group(0)  # Return unchanged
        
        return content  # Don't auto-migrate these
    
    def detect_complex_cases(self, filepath, content):
        """Detect complex cases that need manual migration"""
        complex_patterns = [
            (r'\*ngIf[^>]*\*ngFor', 'Multiple structural directives on same element'),
            (r'\*ngFor[^>]*\*ngIf', 'Multiple structural directives on same element'),
            (r'ngSwitch', 'Switch statements'),
            (r'\*ngIf.*else', 'If-else patterns'),
            (r'\*ngFor.*trackBy.*\(', 'Complex trackBy functions'),
            (r'<ng-container\s+\*ngIf.*<.*\*ngFor', 'Nested structural directives'),
            (r'<ng-container\s+\*ngFor.*<.*\*ngIf', 'Nested structural directives'),
        ]
        
        reasons = []
        for pattern, reason in complex_patterns:
            if re.search(pattern, content):
                reasons.append(reason)
        
        if reasons:
            self.complex_cases.append({
                'file': filepath,
                'reasons': reasons
            })
            return True
        return False
    
    def migrate_file(self, filepath, dry_run=False):
        """Migrate a single file"""
        try:
            with open(filepath, 'r', encoding='utf-8') as f:
                original_content = f.read()
        except Exception as e:
            self.errors.append(f"Error reading {filepath}: {e}")
            return False
        
        # Check for complex cases first
        if self.detect_complex_cases(filepath, original_content):
            print(f"COMPLEX: {filepath} - requires manual migration")
            return False
        
        content = original_content
        
        # Apply simple migrations
        content = self.migrate_simple_ngif(content)
        content = self.migrate_simple_ngfor(content)
        
        # Check if content was modified
        if content != original_content:
            if not dry_run:
                # Create backup
                backup_path = f"{filepath}.backup"
                if not os.path.exists(backup_path):
                    with open(backup_path, 'w', encoding='utf-8') as f:
                        f.write(original_content)
                
                # Write migrated content
                with open(filepath, 'w', encoding='utf-8') as f:
                    f.write(content)
            
            print(f"MIGRATED: {filepath}")
            self.files_modified += 1
            return True
        
        print(f"NO CHANGES: {filepath}")
        return False
    
    def migrate_directory(self, directory, dry_run=False):
        """Migrate all HTML files in directory"""
        html_files = Path(directory).rglob('*.html')
        
        for filepath in html_files:
            self.files_processed += 1
            self.migrate_file(str(filepath), dry_run)
    
    def migrate_module(self, module_name, dry_run=False):
        """Migrate specific module"""
        module_paths = [
            f"./code/client/src/sm_client/app/components/{module_name}",
            f"./code/client/src/*/{module_name}",
        ]
        
        for module_path in module_paths:
            html_files = list(Path('.').glob(f"{module_path}/**/*.html"))
            for filepath in html_files:
                self.files_processed += 1
                self.migrate_file(str(filepath), dry_run)
    
    def generate_report(self):
        """Generate migration report"""
        report = f"""# Migration Report
Generated: {os.popen('date').read().strip()}

## Summary
- Files processed: {self.files_processed}
- Files automatically migrated: {self.files_modified}
- Complex cases requiring manual migration: {len(self.complex_cases)}
- Errors encountered: {len(self.errors)}

## Complex Cases (Manual Migration Required)
"""
        for case in self.complex_cases:
            report += f"- {case['file']}\n"
            for reason in case['reasons']:
                report += f"  * {reason}\n"
        
        if self.errors:
            report += "\n## Errors Encountered\n"
            for error in self.errors:
                report += f"- {error}\n"
        
        with open('MIGRATION_REPORT.md', 'w') as f:
            f.write(report)

def main():
    parser = argparse.ArgumentParser(description='Migrate Angular structural directives to new control flow syntax')
    parser.add_argument('path', nargs='?', default='./code/client/src', help='Path to migrate (default: ./code/client/src)')
    parser.add_argument('--module', help='Migrate specific module only')
    parser.add_argument('--dry-run', action='store_true', help='Show what would be migrated without making changes')
    parser.add_argument('--file', help='Migrate single file')
    
    args = parser.parse_args()
    
    migrator = StructuralDirectiveMigrator()
    
    if args.file:
        migrator.files_processed = 1
        migrator.migrate_file(args.file, args.dry_run)
    elif args.module:
        migrator.migrate_module(args.module, args.dry_run)
    else:
        migrator.migrate_directory(args.path, args.dry_run)
    
    migrator.generate_report()
    
    print(f"\nMigration {'simulation' if args.dry_run else 'run'} complete.")
    print(f"Files processed: {migrator.files_processed}")
    print(f"Files migrated: {migrator.files_modified}")
    print(f"Complex cases: {len(migrator.complex_cases)}")
    print(f"Check MIGRATION_REPORT.md for details.")

if __name__ == "__main__":
    main()