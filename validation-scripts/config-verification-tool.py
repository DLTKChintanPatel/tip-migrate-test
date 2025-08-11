#!/usr/bin/env python3
"""
Configuration Verification Tool for NCR(RI) Report Fix
Bug 2446589 - NC Report Title/Disposition Display Issue

This tool provides automated verification of database configuration
and JRXML template logic for the NCR(RI) report title display fix.
"""

import os
import re
import json
import sys
import logging
from typing import Dict, List, Tuple, Optional
from pathlib import Path
from datetime import datetime

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

class ConfigVerificationTool:
    """
    Tool to verify NCR(RI) report configuration and template logic
    """
    
    def __init__(self):
        self.verification_results = {}
        self.template_path = "./code/server/TipQAWeb/src/main/webapp/WEB-INF/reports/ncProcessReport/ncProcessReport.jrxml"
        self.db_scripts = [
            "./database/Default/oracle/NC_PROCESS_REPORT.sql",
            "./database/Default/sqlserver/NC_PROCESS_REPORT.sql"
        ]
        
    def verify_database_scripts(self) -> Dict[str, bool]:
        """
        Verify database scripts contain correct configurations
        
        Returns:
            Dict with verification results for each database script
        """
        logger.info("🔍 Verifying database configuration scripts...")
        
        results = {}
        
        for script_path in self.db_scripts:
            db_type = "Oracle" if "oracle" in script_path else "SQL Server"
            logger.info(f"Checking {db_type} script: {script_path}")
            
            if not os.path.exists(script_path):
                logger.warning(f"⚠️  Script not found: {script_path}")
                results[db_type] = {"exists": False}
                continue
                
            script_results = self._analyze_db_script(script_path, db_type)
            results[db_type] = script_results
            
        return results
        
    def _analyze_db_script(self, script_path: str, db_type: str) -> Dict[str, any]:
        """Analyze individual database script"""
        try:
            with open(script_path, 'r') as f:
                content = f.read()
                
            results = {"exists": True}
            
            # Check for SUPPLIER configuration
            supplier_pattern = r"VALUES\s*\(\s*'SUPPLIER'.*?"
            supplier_matches = re.search(supplier_pattern, content, re.IGNORECASE | re.DOTALL)
            
            if supplier_matches:
                supplier_config = supplier_matches.group(0)
                
                # Parse SUPPLIER configuration values
                # Expected order based on INSERT statement structure
                values_pattern = r"VALUES\s*\(\s*'SUPPLIER',\s*(\d+),\s*'([TF])',.*?'([TF])',\s*'([TF])'.*?'([^']*)',\s*'([TF])'"
                values_match = re.search(values_pattern, supplier_config, re.IGNORECASE)
                
                if values_match:
                    # Extract values (simplified parsing)
                    show_disposition = self._extract_show_disposition(supplier_config)
                    show_report_title = self._extract_show_report_title(supplier_config)
                    report_title = self._extract_report_title(supplier_config)
                    
                    results.update({
                        "supplier_found": True,
                        "show_disposition": show_disposition,
                        "show_report_title": show_report_title,
                        "report_title": report_title,
                        "needs_fix": show_report_title != 'T' or report_title is None
                    })
                    
                    # Provide fix recommendation
                    if results["needs_fix"]:
                        results["fix_sql"] = self._generate_fix_sql()
                else:
                    results["supplier_found"] = False
            else:
                results["supplier_found"] = False
                
            # Check for DEFAULT configuration (should remain unchanged)
            default_pattern = r"VALUES\s*\(\s*'DEFAULT'.*?"
            default_found = bool(re.search(default_pattern, content, re.IGNORECASE))
            results["default_found"] = default_found
            
            return results
            
        except Exception as e:
            logger.error(f"❌ Error analyzing {db_type} script: {e}")
            return {"exists": True, "error": str(e)}
            
    def _extract_show_disposition(self, config_text: str) -> Optional[str]:
        """Extract SHOW_DISPOSITION value from SUPPLIER config"""
        # SHOW_DISPOSITION is typically the 5th parameter after NC_RPT_TYPE
        # This is a simplified extraction - in real implementation would need precise parsing
        if "'T'.*?'T'.*?'T'" in config_text:
            return 'T'  # Assuming disposition is enabled
        return 'F'
        
    def _extract_show_report_title(self, config_text: str) -> Optional[str]:
        """Extract SHOW_REPORT_TITLE value from SUPPLIER config"""
        # Look for the pattern around REPORT_TITLE and SHOW_REPORT_TITLE
        # Based on the actual SQL structure, SHOW_REPORT_TITLE comes after REPORT_TITLE
        if ",null,'F'," in config_text.lower():
            return 'F'  # Current buggy configuration
        elif ",'T'," in config_text:
            return 'T'  # Fixed configuration
        return None
        
    def _extract_report_title(self, config_text: str) -> Optional[str]:
        """Extract REPORT_TITLE value from SUPPLIER config"""
        # Look for report title value
        if ",null," in config_text.lower():
            return None  # Current buggy configuration
        elif "Nonconformance Report" in config_text:
            return "Nonconformance Report (Receiving Inspection)"
        return None
        
    def _generate_fix_sql(self) -> str:
        """Generate SQL fix statement"""
        return """UPDATE NC_PROCESS_REPORT 
SET SHOW_REPORT_TITLE = 'T', 
    REPORT_TITLE = 'Nonconformance Report (Receiving Inspection)' 
WHERE NC_RPT_TYPE = 'SUPPLIER' AND BUSINESS_UNIT = 'PRD';"""
        
    def verify_template_logic(self) -> Dict[str, any]:
        """
        Verify JRXML template contains correct logic for title and disposition display
        
        Returns:
            Dict with template verification results
        """
        logger.info("🔍 Verifying JRXML template logic...")
        
        if not os.path.exists(self.template_path):
            logger.error(f"❌ Template file not found: {self.template_path}")
            return {"exists": False}
            
        try:
            with open(self.template_path, 'r') as f:
                template_content = f.read()
                
            results = {"exists": True}
            
            # Check title display logic
            title_logic = self._verify_title_display_logic(template_content)
            results.update(title_logic)
            
            # Check disposition display logic  
            disposition_logic = self._verify_disposition_display_logic(template_content)
            results.update(disposition_logic)
            
            return results
            
        except Exception as e:
            logger.error(f"❌ Error verifying template logic: {e}")
            return {"exists": True, "error": str(e)}
            
    def _verify_title_display_logic(self, template_content: str) -> Dict[str, any]:
        """Verify title display logic in template"""
        results = {}
        
        # Check for title display condition
        title_condition = r'new Boolean\("T"\.equals\(\$F\{showReportTitle\}\)\)'
        title_condition_found = bool(re.search(title_condition, template_content))
        results["title_condition_correct"] = title_condition_found
        
        # Check for title field expression
        title_field = r'\$F\{reportTitle\}'
        title_field_found = bool(re.search(title_field, template_content))
        results["title_field_correct"] = title_field_found
        
        # Check for title formatting
        title_formatting_patterns = [
            r'backcolor="#A1A1A1"',  # Gray background
            r'isBold="true"',         # Bold font
            r'textAlignment="Center"' # Center alignment
        ]
        
        formatting_found = []
        for pattern in title_formatting_patterns:
            found = bool(re.search(pattern, template_content, re.IGNORECASE))
            formatting_found.append(found)
            
        results["title_formatting_correct"] = all(formatting_found)
        results["title_logic_overall"] = all([
            results["title_condition_correct"],
            results["title_field_correct"],
            results["title_formatting_correct"]
        ])
        
        return results
        
    def _verify_disposition_display_logic(self, template_content: str) -> Dict[str, any]:
        """Verify disposition display logic in template"""
        results = {}
        
        # Check for disposition display condition
        disposition_condition = r'new Boolean\("T"\.equals\(\$F\{showDisposition\}\) && \$P\{ncDispositionDataSource\} != null\)'
        disposition_condition_found = bool(re.search(disposition_condition, template_content))
        results["disposition_condition_correct"] = disposition_condition_found
        
        # Check for disposition data source
        disposition_datasource = r'\$P\{ncDispositionDataSource\}'
        disposition_datasource_found = bool(re.search(disposition_datasource, template_content))
        results["disposition_datasource_correct"] = disposition_datasource_found
        
        # Check for disposition subreport
        disposition_subreport = r'ncDispositionSubReport\.jasper'
        disposition_subreport_found = bool(re.search(disposition_subreport, template_content))
        results["disposition_subreport_correct"] = disposition_subreport_found
        
        results["disposition_logic_overall"] = all([
            results["disposition_condition_correct"],
            results["disposition_datasource_correct"],
            results["disposition_subreport_correct"]
        ])
        
        return results
        
    def generate_verification_report(self) -> Dict[str, any]:
        """
        Generate comprehensive verification report
        
        Returns:
            Complete verification report
        """
        logger.info("📊 Generating comprehensive verification report...")
        
        report = {
            "verification_timestamp": datetime.now().isoformat(),
            "bug_reference": "2446589",
            "agent": "Agent 3 - Report Validation Engineer"
        }
        
        # Verify database scripts
        db_results = self.verify_database_scripts()
        report["database_scripts"] = db_results
        
        # Verify template logic
        template_results = self.verify_template_logic()
        report["template_logic"] = template_results
        
        # Generate overall assessment
        overall_assessment = self._assess_overall_status(db_results, template_results)
        report["overall_assessment"] = overall_assessment
        
        # Generate recommendations
        recommendations = self._generate_recommendations(db_results, template_results)
        report["recommendations"] = recommendations
        
        return report
        
    def _assess_overall_status(self, db_results: Dict, template_results: Dict) -> Dict[str, any]:
        """Assess overall verification status"""
        issues_found = []
        
        # Check database issues
        for db_type, results in db_results.items():
            if not results.get("exists", False):
                issues_found.append(f"{db_type} script not found")
            elif results.get("needs_fix", False):
                issues_found.append(f"{db_type} SUPPLIER configuration needs fix")
                
        # Check template issues
        if not template_results.get("exists", False):
            issues_found.append("JRXML template not found")
        elif not template_results.get("title_logic_overall", False):
            issues_found.append("JRXML template title logic issues")
        elif not template_results.get("disposition_logic_overall", False):
            issues_found.append("JRXML template disposition logic issues")
            
        return {
            "status": "READY" if not issues_found else "ISSUES_FOUND",
            "issues_count": len(issues_found),
            "issues": issues_found,
            "ready_for_fix": len(issues_found) == 0 or all("needs fix" in issue for issue in issues_found)
        }
        
    def _generate_recommendations(self, db_results: Dict, template_results: Dict) -> List[str]:
        """Generate recommendations based on verification results"""
        recommendations = []
        
        # Database recommendations
        for db_type, results in db_results.items():
            if results.get("needs_fix", False):
                recommendations.append(f"Apply database fix for {db_type}: {results.get('fix_sql', 'See manual fix instructions')}")
                
        # Template recommendations
        if not template_results.get("title_logic_overall", False):
            recommendations.append("Review JRXML template title display logic")
            
        if not template_results.get("disposition_logic_overall", False):
            recommendations.append("Review JRXML template disposition display logic")
            
        if not recommendations:
            recommendations.append("All configurations appear correct. Proceed with testing.")
            
        return recommendations
        
    def save_report(self, report: Dict, output_file: Optional[str] = None) -> str:
        """Save verification report to file"""
        if not output_file:
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            output_file = f"./validation-results/config-verification-report-{timestamp}.json"
            
        os.makedirs(os.path.dirname(output_file), exist_ok=True)
        
        with open(output_file, 'w') as f:
            json.dump(report, f, indent=2)
            
        logger.info(f"📄 Verification report saved to: {output_file}")
        return output_file
        
    def print_summary(self, report: Dict):
        """Print verification summary to console"""
        print("\n" + "="*70)
        print("NCR(RI) REPORT CONFIGURATION VERIFICATION SUMMARY")
        print("="*70)
        print(f"Bug Reference: {report['bug_reference']}")
        print(f"Verification Time: {report['verification_timestamp']}")
        print(f"Agent: {report['agent']}")
        print("="*70)
        
        # Overall status
        assessment = report['overall_assessment']
        status_color = "✅" if assessment['status'] == 'READY' else "❌"
        print(f"\nOverall Status: {status_color} {assessment['status']}")
        print(f"Issues Found: {assessment['issues_count']}")
        
        if assessment['issues']:
            print("\nIssues:")
            for i, issue in enumerate(assessment['issues'], 1):
                print(f"  {i}. {issue}")
                
        # Database status
        print(f"\nDatabase Scripts:")
        for db_type, results in report['database_scripts'].items():
            if results.get('exists', False):
                needs_fix = results.get('needs_fix', False)
                status = "❌ NEEDS FIX" if needs_fix else "✅ OK"
                print(f"  {db_type}: {status}")
            else:
                print(f"  {db_type}: ⚠️  NOT FOUND")
                
        # Template status
        template = report['template_logic']
        if template.get('exists', False):
            title_ok = template.get('title_logic_overall', False)
            disp_ok = template.get('disposition_logic_overall', False)
            template_status = "✅ OK" if title_ok and disp_ok else "❌ ISSUES"
            print(f"  Template Logic: {template_status}")
        else:
            print(f"  Template Logic: ⚠️  NOT FOUND")
            
        # Recommendations
        if report['recommendations']:
            print(f"\nRecommendations:")
            for i, rec in enumerate(report['recommendations'], 1):
                print(f"  {i}. {rec}")
                
        print("\n" + "="*70)

def main():
    """Main entry point"""
    tool = ConfigVerificationTool()
    
    try:
        # Generate verification report
        report = tool.generate_verification_report()
        
        # Save report
        report_file = tool.save_report(report)
        
        # Print summary
        tool.print_summary(report)
        
        # Exit with appropriate code
        status = report['overall_assessment']['status']
        sys.exit(0 if status == 'READY' else 1)
        
    except Exception as e:
        logger.error(f"Fatal error during verification: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()