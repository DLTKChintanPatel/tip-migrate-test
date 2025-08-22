#!/usr/bin/env python3
"""
Analyze HTML templates for elements that might be missing from component imports.
This finds potential NG8001 errors (unknown elements).
"""

import os
import re
import glob

def find_custom_elements_in_templates():
    """Find custom elements in HTML templates that might need component imports"""
    templates_path = "src/sm_client/app/components"
    issues_found = []
    
    # Common custom elements that often cause NG8001 errors
    custom_elements = [
        'router-outlet',
        'ng-multiselect-dropdown', 
        'dx-html-editor',
        'dx-text-box',
        'dx-button',
        'as-split',
        'as-split-area',
        'tip-grid',
        'tip-attachment-bar',
        'tip-date-field',
        'tip-reassignee-find-form',
        'disposition-code-find-form'
    ]
    
    # Get all HTML template files
    pattern = os.path.join(templates_path, "**", "*.html")
    template_files = glob.glob(pattern, recursive=True)
    
    print(f"Analyzing {len(template_files)} template files...")
    
    element_usage = {}
    
    for file_path in template_files:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            for element in custom_elements:
                # Look for element usage (both self-closing and with content)
                patterns = [
                    rf'<{element}[^>]*>',
                    rf'<{element}[^>]*/>'
                ]
                
                found = False
                for pattern in patterns:
                    if re.search(pattern, content, re.IGNORECASE):
                        found = True
                        break
                
                if found:
                    if element not in element_usage:
                        element_usage[element] = []
                    element_usage[element].append(file_path)
        
        except Exception as e:
            print(f"Error analyzing {file_path}: {e}")
    
    return element_usage

def analyze_component_for_element(html_file, element):
    """Check if the corresponding component has the right imports for the element"""
    # Convert HTML file to component file
    component_file = html_file.replace('.html', '.component.ts')
    
    if not os.path.exists(component_file):
        return "No component file found"
    
    try:
        with open(component_file, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Map elements to required modules/components
        element_requirements = {
            'router-outlet': 'RouterModule',
            'ng-multiselect-dropdown': 'NgMultiSelectDropDownModule',
            'dx-html-editor': 'DxHtmlEditorModule',
            'dx-text-box': 'DxTextBoxModule',
            'dx-button': 'DxButtonModule',
            'as-split': 'AngularSplitModule',
            'as-split-area': 'AngularSplitModule',
            'tip-grid': 'GridModule',
            'tip-attachment-bar': 'TipAttachmentBarComponent',
            'tip-date-field': 'TipDateFieldComponent',
            'tip-reassignee-find-form': 'ReassigneeFindFormComponent',
            'disposition-code-find-form': 'DispositionCodeFindFormComponent'
        }
        
        required = element_requirements.get(element)
        if not required:
            return "Unknown requirement"
        
        # Check if imports array contains the required module/component
        imports_match = re.search(r'imports:\s*\[(.*?)\]', content, re.DOTALL)
        if not imports_match:
            return "No imports array found"
        
        imports_content = imports_match.group(1)
        if required in imports_content:
            return "✅ Present"
        else:
            return f"❌ Missing {required}"
    
    except Exception as e:
        return f"Error: {e}"

def main():
    print("🔍 TEMPLATE ELEMENT ANALYSIS")
    print("="*50)
    
    element_usage = find_custom_elements_in_templates()
    
    if not element_usage:
        print("✅ No custom elements found!")
        return
    
    print("📊 Custom element usage summary:")
    print()
    
    total_issues = 0
    
    for element, files in element_usage.items():
        print(f"🏷️  {element} ({len(files)} files):")
        
        # Sample first few files and check their component imports
        sample_files = files[:3]
        for file in sample_files:
            status = analyze_component_for_element(file, element)
            print(f"   {status} - {file}")
            if "❌" in status:
                total_issues += 1
        
        if len(files) > 3:
            print(f"   ... and {len(files) - 3} more")
        print()
    
    if total_issues > 0:
        print(f"⚠️  Found {total_issues} potential import issues to investigate")
    else:
        print("✅ All sampled components appear to have correct imports")

if __name__ == "__main__":
    main()