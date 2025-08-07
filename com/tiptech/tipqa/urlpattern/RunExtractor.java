package com.tiptech.tipqa.urlpattern;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;

/**
 * Test runner for the URL Pattern Extractor
 */
public class RunExtractor {
    
    public static void main(String[] args) {
        // Path to the controller directory in the codebase
        String controllerDir = "C:\\TIP Repos\\TIP 10.19\\TIP\\agents\\agent-url-pattern-extraction-specialist\\code\\server\\TipQAWeb\\src\\main\\java\\com\\tiptech\\tipqaweb\\controller";
        String outputDir = "C:\\TIP Repos\\TIP 10.19\\TIP\\agents\\agent-url-pattern-extraction-specialist";
        
        try {
            System.out.println("=".repeat(80));
            System.out.println("URL PATTERN EXTRACTION TOOL - TEST RUN");
            System.out.println("=".repeat(80));
            
            UrlPatternExtractor extractor = new UrlPatternExtractor();
            
            System.out.println("Scanning controllers in: " + controllerDir);
            extractor.extractFromDirectory(controllerDir);
            
            // Generate reports
            String textReport = extractor.generateReport();
            String jsonReport = extractor.generateJsonReport();
            
            // Write reports to files
            String textReportFile = outputDir + "\\url_patterns_report.txt";
            String jsonReportFile = outputDir + "\\url_patterns_report.json";
            
            Files.write(Paths.get(textReportFile), textReport.getBytes());
            Files.write(Paths.get(jsonReportFile), jsonReport.getBytes());
            
            System.out.println("Text report written to: " + textReportFile);
            System.out.println("JSON report written to: " + jsonReportFile);
            
            // Display summary
            System.out.println("\nEXTRACTION SUMMARY:");
            System.out.println("- Total endpoints found: " + extractor.getEndpoints().size());
            System.out.println("- Unique path variables found: " + extractor.getPathVariables().size());
            System.out.println("- Path variables: " + extractor.getPathVariables());
            
            // Show first few endpoints as sample
            System.out.println("\nSAMPLE ENDPOINTS (first 10):");
            extractor.getEndpoints().values().stream()
                .limit(10)
                .forEach(endpoint -> System.out.println("  " + endpoint));
            
            System.out.println("\n" + "=".repeat(80));
            System.out.println("URL PATTERN EXTRACTION COMPLETED SUCCESSFULLY");
            System.out.println("=".repeat(80));
            
        } catch (IOException e) {
            System.err.println("Error running extraction: " + e.getMessage());
            e.printStackTrace();
            System.exit(1);
        }
    }
}