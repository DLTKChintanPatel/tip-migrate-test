package com.tiptech.migration.validation;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.nio.file.*;
import java.io.*;
import java.util.*;

/**
 * Comprehensive validation report generator for database migration validation
 * Generates detailed reports in multiple formats (HTML, JSON, CSV)
 */
public class ValidationReportGenerator {
    
    private final Path outputDirectory;
    private final MigrationLogger logger;
    
    public ValidationReportGenerator(Path outputDirectory, MigrationLogger logger) throws IOException {
        this.outputDirectory = outputDirectory;
        this.logger = logger;
        Files.createDirectories(outputDirectory);
    }
    
    /**
     * Generates comprehensive validation report
     */
    public ValidationReportSummary generateReport(MigrationValidationReport validationReport) throws IOException {
        logger.info("Generating comprehensive validation report");
        
        ValidationReportSummary summary = new ValidationReportSummary();
        summary.setGeneratedAt(LocalDateTime.now());
        summary.setReportDirectory(outputDirectory);
        
        // Generate HTML report
        Path htmlReport = generateHtmlReport(validationReport);
        summary.setHtmlReportPath(htmlReport);
        
        // Generate JSON report
        Path jsonReport = generateJsonReport(validationReport);
        summary.setJsonReportPath(jsonReport);
        
        // Generate CSV summary
        Path csvReport = generateCsvSummary(validationReport);
        summary.setCsvReportPath(csvReport);
        
        // Generate executive summary
        Path executiveSummary = generateExecutiveSummary(validationReport);
        summary.setExecutiveSummaryPath(executiveSummary);
        
        // Generate detailed logs
        Path detailedLogs = generateDetailedLogs(validationReport);
        summary.setDetailedLogsPath(detailedLogs);
        
        logger.info("Validation report generated successfully at: " + outputDirectory);
        return summary;
    }
    
    /**
     * Generates HTML report
     */
    private Path generateHtmlReport(MigrationValidationReport report) throws IOException {
        logger.info("Generating HTML report");
        
        Path htmlFile = outputDirectory.resolve("migration-validation-report.html");
        
        try (PrintWriter writer = new PrintWriter(Files.newBufferedWriter(htmlFile))) {
            writer.println(generateHtmlContent(report));
        }
        
        return htmlFile;
    }
    
    /**
     * Generates HTML content
     */
    private String generateHtmlContent(MigrationValidationReport report) {
        StringBuilder html = new StringBuilder();
        
        html.append("<!DOCTYPE html>\n");
        html.append("<html lang='en'>\n");
        html.append("<head>\n");
        html.append("    <meta charset='UTF-8'>\n");
        html.append("    <meta name='viewport' content='width=device-width, initial-scale=1.0'>\n");
        html.append("    <title>Database Migration Validation Report</title>\n");
        html.append("    <style>\n");
        html.append(getHtmlStyles());
        html.append("    </style>\n");
        html.append("</head>\n");
        html.append("<body>\n");
        
        // Header
        html.append(generateHtmlHeader(report));
        
        // Executive Summary
        html.append(generateHtmlExecutiveSummary(report));
        
        // Validation Results
        html.append(generateHtmlValidationResults(report));
        
        // Schema Changes
        html.append(generateHtmlSchemaChanges(report));
        
        // Data Integrity Results
        html.append(generateHtmlDataIntegrityResults(report));
        
        // Staging Validation Results
        html.append(generateHtmlStagingResults(report));
        
        // Hibernate Mapping Results
        html.append(generateHtmlHibernateMappingResults(report));
        
        // Recommendations
        html.append(generateHtmlRecommendations(report));
        
        // Footer
        html.append(generateHtmlFooter());
        
        html.append("</body>\n");
        html.append("</html>\n");
        
        return html.toString();
    }
    
    /**
     * Gets HTML styles
     */
    private String getHtmlStyles() {
        return """
            body { font-family: Arial, sans-serif; margin: 20px; background-color: #f5f5f5; }
            .container { max-width: 1200px; margin: 0 auto; background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
            .header { text-align: center; border-bottom: 2px solid #007acc; padding-bottom: 20px; margin-bottom: 30px; }
            .header h1 { color: #007acc; margin: 0; }
            .header .subtitle { color: #666; margin-top: 10px; }
            .section { margin-bottom: 30px; }
            .section h2 { color: #333; border-bottom: 1px solid #ddd; padding-bottom: 10px; }
            .section h3 { color: #555; margin-top: 20px; }
            .status-success { color: #28a745; font-weight: bold; }
            .status-warning { color: #ffc107; font-weight: bold; }
            .status-failure { color: #dc3545; font-weight: bold; }
            .summary-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin: 20px 0; }
            .summary-card { background: #f8f9fa; padding: 15px; border-radius: 5px; border-left: 4px solid #007acc; }
            .summary-card h4 { margin: 0 0 10px 0; color: #333; }
            .summary-card .value { font-size: 24px; font-weight: bold; color: #007acc; }
            table { width: 100%; border-collapse: collapse; margin: 15px 0; }
            th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
            th { background-color: #f8f9fa; font-weight: bold; color: #333; }
            tr:hover { background-color: #f8f9fa; }
            .error-list, .warning-list { margin: 10px 0; }
            .error-item { background: #f8d7da; color: #721c24; padding: 8px; margin: 5px 0; border-radius: 4px; border-left: 4px solid #dc3545; }
            .warning-item { background: #fff3cd; color: #856404; padding: 8px; margin: 5px 0; border-radius: 4px; border-left: 4px solid #ffc107; }
            .success-item { background: #d4edda; color: #155724; padding: 8px; margin: 5px 0; border-radius: 4px; border-left: 4px solid #28a745; }
            .code-block { background: #f8f9fa; padding: 15px; border-radius: 5px; font-family: monospace; overflow-x: auto; margin: 10px 0; }
            .footer { text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; }
            """;
    }
    
    /**
     * Generates HTML header
     */
    private String generateHtmlHeader(MigrationValidationReport report) {
        StringBuilder html = new StringBuilder();
        html.append("<div class='container'>\n");
        html.append("    <div class='header'>\n");
        html.append("        <h1>Database Migration Validation Report</h1>\n");
        html.append("        <div class='subtitle'>\n");
        html.append("            Migration Path: ").append(report.getMigrationPath()).append("<br>\n");
        html.append("            Database Type: ").append(report.getDatabaseType()).append("<br>\n");
        html.append("            Generated: ").append(LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"))).append("\n");
        html.append("        </div>\n");
        html.append("    </div>\n");
        
        return html.toString();
    }
    
    /**
     * Generates HTML executive summary
     */
    private String generateHtmlExecutiveSummary(MigrationValidationReport report) {
        StringBuilder html = new StringBuilder();
        html.append("    <div class='section'>\n");
        html.append("        <h2>Executive Summary</h2>\n");
        
        String statusClass = getStatusClass(report.getOverallResult());
        html.append("        <p>Overall Result: <span class='").append(statusClass).append("'>")
            .append(report.getOverallResult()).append("</span></p>\n");
        
        html.append("        <div class='summary-grid'>\n");
        
        // Summary cards
        html.append("            <div class='summary-card'>\n");
        html.append("                <h4>Validation Duration</h4>\n");
        html.append("                <div class='value'>").append(calculateDuration(report.getStartTime(), report.getEndTime())).append("</div>\n");
        html.append("            </div>\n");
        
        html.append("            <div class='summary-card'>\n");
        html.append("                <h4>Schema Changes</h4>\n");
        html.append("                <div class='value'>").append(report.getSchemaChanges().size()).append("</div>\n");
        html.append("            </div>\n");
        
        html.append("            <div class='summary-card'>\n");
        html.append("                <h4>Total Errors</h4>\n");
        html.append("                <div class='value'>").append(getTotalErrorCount(report)).append("</div>\n");
        html.append("            </div>\n");
        
        html.append("            <div class='summary-card'>\n");
        html.append("                <h4>Total Warnings</h4>\n");
        html.append("                <div class='value'>").append(getTotalWarningCount(report)).append("</div>\n");
        html.append("            </div>\n");
        
        html.append("        </div>\n");
        html.append("    </div>\n");
        
        return html.toString();
    }
    
    /**
     * Generates HTML validation results
     */
    private String generateHtmlValidationResults(MigrationValidationReport report) {
        StringBuilder html = new StringBuilder();
        html.append("    <div class='section'>\n");
        html.append("        <h2>Validation Results</h2>\n");
        
        // Pre-validation results
        if (!report.getPreValidationErrors().isEmpty() || !report.getPreValidationWarnings().isEmpty()) {
            html.append("        <h3>Pre-Migration Validation</h3>\n");
            html.append(generateErrorWarningList(report.getPreValidationErrors(), report.getPreValidationWarnings()));
        }
        
        // Schema validation results
        if (!report.getSchemaValidationErrors().isEmpty() || !report.getSchemaValidationWarnings().isEmpty()) {
            html.append("        <h3>Schema Validation</h3>\n");
            html.append(generateErrorWarningList(report.getSchemaValidationErrors(), report.getSchemaValidationWarnings()));
        }
        
        // Post-validation results
        if (!report.getPostValidationErrors().isEmpty() || !report.getPostValidationWarnings().isEmpty()) {
            html.append("        <h3>Post-Migration Validation</h3>\n");
            html.append(generateErrorWarningList(report.getPostValidationErrors(), report.getPostValidationWarnings()));
        }
        
        html.append("    </div>\n");
        
        return html.toString();
    }
    
    /**
     * Generates HTML schema changes section
     */
    private String generateHtmlSchemaChanges(MigrationValidationReport report) {
        StringBuilder html = new StringBuilder();
        html.append("    <div class='section'>\n");
        html.append("        <h2>Schema Changes</h2>\n");
        
        if (report.getSchemaChanges().isEmpty()) {
            html.append("        <p>No schema changes detected.</p>\n");
        } else {
            html.append("        <table>\n");
            html.append("            <thead>\n");
            html.append("                <tr>\n");
            html.append("                    <th>Type</th>\n");
            html.append("                    <th>Object Type</th>\n");
            html.append("                    <th>Object Name</th>\n");
            html.append("                    <th>Description</th>\n");
            html.append("                    <th>Impact Level</th>\n");
            html.append("                </tr>\n");
            html.append("            </thead>\n");
            html.append("            <tbody>\n");
            
            for (SchemaChange change : report.getSchemaChanges()) {
                html.append("                <tr>\n");
                html.append("                    <td>").append(change.getType()).append("</td>\n");
                html.append("                    <td>").append(change.getObjectType()).append("</td>\n");
                html.append("                    <td>").append(change.getObjectName()).append("</td>\n");
                html.append("                    <td>").append(change.getDescription()).append("</td>\n");
                html.append("                    <td>").append(getImpactLevelText(change.getImpactLevel())).append("</td>\n");
                html.append("                </tr>\n");
            }
            
            html.append("            </tbody>\n");
            html.append("        </table>\n");
        }
        
        html.append("    </div>\n");
        
        return html.toString();
    }
    
    /**
     * Generates HTML data integrity results
     */
    private String generateHtmlDataIntegrityResults(MigrationValidationReport report) {
        StringBuilder html = new StringBuilder();
        html.append("    <div class='section'>\n");
        html.append("        <h2>Data Integrity Validation</h2>\n");
        
        if (report.getDataIntegrityResult() != null) {
            DataIntegrityResult integrity = report.getDataIntegrityResult();
            
            html.append("        <h3>Integrity Check Results</h3>\n");
            html.append("        <table>\n");
            html.append("            <thead>\n");
            html.append("                <tr>\n");
            html.append("                    <th>Check Name</th>\n");
            html.append("                    <th>Status</th>\n");
            html.append("                    <th>Critical</th>\n");
            html.append("                    <th>Issues</th>\n");
            html.append("                </tr>\n");
            html.append("            </thead>\n");
            html.append("            <tbody>\n");
            
            for (IntegrityCheckResult check : integrity.getCheckResults()) {
                html.append("                <tr>\n");
                html.append("                    <td>").append(check.getCheckName()).append("</td>\n");
                html.append("                    <td><span class='").append(check.isPassed() ? "status-success" : "status-failure")
                        .append("'>").append(check.isPassed() ? "PASSED" : "FAILED").append("</span></td>\n");
                html.append("                    <td>").append(check.isCritical() ? "Yes" : "No").append("</td>\n");
                html.append("                    <td>").append(check.getErrors().size() + check.getWarnings().size()).append("</td>\n");
                html.append("                </tr>\n");
            }
            
            html.append("            </tbody>\n");
            html.append("        </table>\n");
        } else {
            html.append("        <p>Data integrity validation not performed.</p>\n");
        }
        
        html.append("    </div>\n");
        
        return html.toString();
    }
    
    /**
     * Generates HTML staging results
     */
    private String generateHtmlStagingResults(MigrationValidationReport report) {
        StringBuilder html = new StringBuilder();
        html.append("    <div class='section'>\n");
        html.append("        <h2>Staging Environment Validation</h2>\n");
        
        if (report.getStagingValidationResult() != null) {
            StagingValidationResult staging = report.getStagingValidationResult();
            
            String statusClass = staging.isSuccess() ? "status-success" : "status-failure";
            html.append("        <p>Status: <span class='").append(statusClass).append("'>")
                .append(staging.isSuccess() ? "SUCCESS" : "FAILURE").append("</span></p>\n");
            
            if (!staging.getSteps().isEmpty()) {
                html.append("        <h3>Execution Steps</h3>\n");
                html.append("        <ul>\n");
                for (String step : staging.getSteps()) {
                    html.append("            <li class='success-item'>").append(step).append("</li>\n");
                }
                html.append("        </ul>\n");
            }
            
            html.append(generateErrorWarningList(staging.getErrors(), staging.getWarnings()));
            
        } else {
            html.append("        <p>Staging environment validation not performed.</p>\n");
        }
        
        html.append("    </div>\n");
        
        return html.toString();
    }
    
    /**
     * Generates HTML Hibernate mapping results
     */
    private String generateHtmlHibernateMappingResults(MigrationValidationReport report) {
        StringBuilder html = new StringBuilder();
        html.append("    <div class='section'>\n");
        html.append("        <h2>Hibernate Mapping Validation</h2>\n");
        
        if (report.getHibernateMappingResult() != null) {
            HibernateMappingValidationResult hibernate = report.getHibernateMappingResult();
            
            String statusClass = hibernate.isCompatible() ? "status-success" : "status-failure";
            html.append("        <p>Compatibility: <span class='").append(statusClass).append("'>")
                .append(hibernate.isCompatible() ? "COMPATIBLE" : "INCOMPATIBLE").append("</span></p>\n");
            
            if (!hibernate.getMappingIssues().isEmpty()) {
                html.append("        <h3>Mapping Issues</h3>\n");
                html.append("        <div class='error-list'>\n");
                for (String issue : hibernate.getMappingIssues()) {
                    html.append("            <div class='error-item'>").append(issue).append("</div>\n");
                }
                html.append("        </div>\n");
            }
            
            if (!hibernate.getWarnings().isEmpty()) {
                html.append("        <h3>Warnings</h3>\n");
                html.append("        <div class='warning-list'>\n");
                for (String warning : hibernate.getWarnings()) {
                    html.append("            <div class='warning-item'>").append(warning).append("</div>\n");
                }
                html.append("        </div>\n");
            }
            
        } else {
            html.append("        <p>Hibernate mapping validation not performed.</p>\n");
        }
        
        html.append("    </div>\n");
        
        return html.toString();
    }
    
    /**
     * Generates HTML recommendations
     */
    private String generateHtmlRecommendations(MigrationValidationReport report) {
        StringBuilder html = new StringBuilder();
        html.append("    <div class='section'>\n");
        html.append("        <h2>Recommendations</h2>\n");
        
        List<String> recommendations = generateRecommendations(report);
        
        if (recommendations.isEmpty()) {
            html.append("        <p class='success-item'>No specific recommendations. Migration validation completed successfully.</p>\n");
        } else {
            html.append("        <ul>\n");
            for (String recommendation : recommendations) {
                html.append("            <li>").append(recommendation).append("</li>\n");
            }
            html.append("        </ul>\n");
        }
        
        html.append("    </div>\n");
        
        return html.toString();
    }
    
    /**
     * Generates HTML footer
     */
    private String generateHtmlFooter() {
        return """
                <div class='footer'>
                    <p>Generated by Database Migration Validation Framework</p>
                    <p>Report generated on: """ + LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")) + """</p>
                </div>
            </div>
            """;
    }
    
    /**
     * Generates JSON report
     */
    private Path generateJsonReport(MigrationValidationReport report) throws IOException {
        logger.info("Generating JSON report");
        
        Path jsonFile = outputDirectory.resolve("migration-validation-report.json");
        
        try (PrintWriter writer = new PrintWriter(Files.newBufferedWriter(jsonFile))) {
            writer.println(generateJsonContent(report));
        }
        
        return jsonFile;
    }
    
    /**
     * Generates JSON content
     */
    private String generateJsonContent(MigrationValidationReport report) {
        StringBuilder json = new StringBuilder();
        json.append("{\n");
        json.append("  \"migrationValidationReport\": {\n");
        json.append("    \"migrationPath\": \"").append(report.getMigrationPath()).append("\",\n");
        json.append("    \"databaseType\": \"").append(report.getDatabaseType()).append("\",\n");
        json.append("    \"startTime\": \"").append(report.getStartTime()).append("\",\n");
        json.append("    \"endTime\": \"").append(report.getEndTime()).append("\",\n");
        json.append("    \"overallResult\": \"").append(report.getOverallResult()).append("\",\n");
        json.append("    \"rollbackPoint\": \"").append(report.getRollbackPoint()).append("\",\n");
        
        // Schema changes
        json.append("    \"schemaChanges\": [\n");
        for (int i = 0; i < report.getSchemaChanges().size(); i++) {
            SchemaChange change = report.getSchemaChanges().get(i);
            json.append("      {\n");
            json.append("        \"type\": \"").append(change.getType()).append("\",\n");
            json.append("        \"objectType\": \"").append(change.getObjectType()).append("\",\n");
            json.append("        \"objectName\": \"").append(change.getObjectName()).append("\",\n");
            json.append("        \"description\": \"").append(escapeJson(change.getDescription())).append("\",\n");
            json.append("        \"impactLevel\": ").append(change.getImpactLevel()).append("\n");
            json.append("      }").append(i < report.getSchemaChanges().size() - 1 ? "," : "").append("\n");
        }
        json.append("    ],\n");
        
        // Validation errors and warnings
        json.append("    \"errors\": ").append(listToJsonArray(report.getErrors())).append(",\n");
        json.append("    \"warnings\": ").append(listToJsonArray(report.getWarnings())).append(",\n");
        json.append("    \"preValidationErrors\": ").append(listToJsonArray(report.getPreValidationErrors())).append(",\n");
        json.append("    \"preValidationWarnings\": ").append(listToJsonArray(report.getPreValidationWarnings())).append(",\n");
        json.append("    \"schemaValidationErrors\": ").append(listToJsonArray(report.getSchemaValidationErrors())).append(",\n");
        json.append("    \"schemaValidationWarnings\": ").append(listToJsonArray(report.getSchemaValidationWarnings())).append(",\n");
        json.append("    \"postValidationErrors\": ").append(listToJsonArray(report.getPostValidationErrors())).append(",\n");
        json.append("    \"postValidationWarnings\": ").append(listToJsonArray(report.getPostValidationWarnings())).append("\n");
        
        json.append("  },\n");
        json.append("  \"generatedAt\": \"").append(LocalDateTime.now()).append("\"\n");
        json.append("}\n");
        
        return json.toString();
    }
    
    /**
     * Generates CSV summary
     */
    private Path generateCsvSummary(MigrationValidationReport report) throws IOException {
        logger.info("Generating CSV summary");
        
        Path csvFile = outputDirectory.resolve("migration-validation-summary.csv");
        
        try (PrintWriter writer = new PrintWriter(Files.newBufferedWriter(csvFile))) {
            writer.println("Category,Status,Count,Details");
            
            writer.println("Overall," + report.getOverallResult() + ",1," + 
                          calculateDuration(report.getStartTime(), report.getEndTime()));
            
            writer.println("Schema Changes,INFO," + report.getSchemaChanges().size() + ",");
            writer.println("Pre-Validation Errors,ERROR," + report.getPreValidationErrors().size() + ",");
            writer.println("Pre-Validation Warnings,WARNING," + report.getPreValidationWarnings().size() + ",");
            writer.println("Schema Validation Errors,ERROR," + report.getSchemaValidationErrors().size() + ",");
            writer.println("Schema Validation Warnings,WARNING," + report.getSchemaValidationWarnings().size() + ",");
            writer.println("Post-Validation Errors,ERROR," + report.getPostValidationErrors().size() + ",");
            writer.println("Post-Validation Warnings,WARNING," + report.getPostValidationWarnings().size() + ",");
            
            if (report.getDataIntegrityResult() != null) {
                long passedChecks = report.getDataIntegrityResult().getCheckResults().stream()
                    .mapToLong(check -> check.isPassed() ? 1 : 0).sum();
                long failedChecks = report.getDataIntegrityResult().getCheckResults().size() - passedChecks;
                
                writer.println("Data Integrity Passed,SUCCESS," + passedChecks + ",");
                writer.println("Data Integrity Failed,ERROR," + failedChecks + ",");
            }
            
            if (report.getStagingValidationResult() != null) {
                writer.println("Staging Validation," + 
                              (report.getStagingValidationResult().isSuccess() ? "SUCCESS" : "FAILURE") + 
                              ",1,");
            }
            
            if (report.getHibernateMappingResult() != null) {
                writer.println("Hibernate Mapping," + 
                              (report.getHibernateMappingResult().isCompatible() ? "SUCCESS" : "FAILURE") + 
                              ",1,");
            }
        }
        
        return csvFile;
    }
    
    /**
     * Generates executive summary
     */
    private Path generateExecutiveSummary(MigrationValidationReport report) throws IOException {
        logger.info("Generating executive summary");
        
        Path summaryFile = outputDirectory.resolve("executive-summary.txt");
        
        try (PrintWriter writer = new PrintWriter(Files.newBufferedWriter(summaryFile))) {
            writer.println("DATABASE MIGRATION VALIDATION - EXECUTIVE SUMMARY");
            writer.println("=" .repeat(60));
            writer.println();
            
            writer.println("Migration Path: " + report.getMigrationPath());
            writer.println("Database Type: " + report.getDatabaseType());
            writer.println("Validation Start: " + report.getStartTime());
            writer.println("Validation End: " + report.getEndTime());
            writer.println("Duration: " + calculateDuration(report.getStartTime(), report.getEndTime()));
            writer.println();
            
            writer.println("OVERALL RESULT: " + report.getOverallResult());
            writer.println();
            
            writer.println("SUMMARY STATISTICS:");
            writer.println("- Schema Changes: " + report.getSchemaChanges().size());
            writer.println("- Total Errors: " + getTotalErrorCount(report));
            writer.println("- Total Warnings: " + getTotalWarningCount(report));
            writer.println();
            
            if (report.getOverallResult() == MigrationValidationFramework.ValidationResult.SUCCESS) {
                writer.println("RECOMMENDATION: Migration can proceed to production deployment.");
            } else if (report.getOverallResult() == MigrationValidationFramework.ValidationResult.WARNING) {
                writer.println("RECOMMENDATION: Migration can proceed with caution. Review warnings before deployment.");
            } else {
                writer.println("RECOMMENDATION: Migration should NOT proceed. Address critical issues before retrying.");
            }
            
            writer.println();
            writer.println("For detailed information, see the complete HTML report.");
        }
        
        return summaryFile;
    }
    
    /**
     * Generates detailed logs
     */
    private Path generateDetailedLogs(MigrationValidationReport report) throws IOException {
        logger.info("Generating detailed logs");
        
        Path logsFile = outputDirectory.resolve("detailed-validation-logs.txt");
        
        try (PrintWriter writer = new PrintWriter(Files.newBufferedWriter(logsFile))) {
            writer.println("DATABASE MIGRATION VALIDATION - DETAILED LOGS");
            writer.println("=" .repeat(60));
            writer.println();
            
            // All errors
            if (getTotalErrorCount(report) > 0) {
                writer.println("ERRORS:");
                writer.println("-" .repeat(40));
                writeListToFile(writer, report.getErrors(), "General");
                writeListToFile(writer, report.getPreValidationErrors(), "Pre-Validation");
                writeListToFile(writer, report.getSchemaValidationErrors(), "Schema Validation");
                writeListToFile(writer, report.getPostValidationErrors(), "Post-Validation");
                writer.println();
            }
            
            // All warnings
            if (getTotalWarningCount(report) > 0) {
                writer.println("WARNINGS:");
                writer.println("-" .repeat(40));
                writeListToFile(writer, report.getWarnings(), "General");
                writeListToFile(writer, report.getPreValidationWarnings(), "Pre-Validation");
                writeListToFile(writer, report.getSchemaValidationWarnings(), "Schema Validation");
                writeListToFile(writer, report.getPostValidationWarnings(), "Post-Validation");
                writer.println();
            }
            
            // Schema changes detail
            if (!report.getSchemaChanges().isEmpty()) {
                writer.println("SCHEMA CHANGES DETAIL:");
                writer.println("-" .repeat(40));
                for (SchemaChange change : report.getSchemaChanges()) {
                    writer.println("- " + change.getType() + " " + change.getObjectType() + 
                                  " " + change.getObjectName() + ": " + change.getDescription());
                    if (change.getSqlStatement() != null) {
                        writer.println("  SQL: " + change.getSqlStatement().replaceAll("\\s+", " ").trim());
                    }
                    writer.println("  Impact Level: " + getImpactLevelText(change.getImpactLevel()));
                    writer.println();
                }
            }
        }
        
        return logsFile;
    }
    
    // Helper methods
    private String getStatusClass(MigrationValidationFramework.ValidationResult result) {
        switch (result) {
            case SUCCESS: return "status-success";
            case WARNING: return "status-warning";
            case FAILURE:
            case ROLLBACK_REQUIRED:
            default: return "status-failure";
        }
    }
    
    private String calculateDuration(LocalDateTime start, LocalDateTime end) {
        if (start == null || end == null) return "Unknown";
        
        long seconds = java.time.Duration.between(start, end).getSeconds();
        long hours = seconds / 3600;
        long minutes = (seconds % 3600) / 60;
        seconds = seconds % 60;
        
        if (hours > 0) {
            return String.format("%d hours, %d minutes, %d seconds", hours, minutes, seconds);
        } else if (minutes > 0) {
            return String.format("%d minutes, %d seconds", minutes, seconds);
        } else {
            return seconds + " seconds";
        }
    }
    
    private int getTotalErrorCount(MigrationValidationReport report) {
        return report.getErrors().size() + 
               report.getPreValidationErrors().size() + 
               report.getSchemaValidationErrors().size() + 
               report.getPostValidationErrors().size();
    }
    
    private int getTotalWarningCount(MigrationValidationReport report) {
        return report.getWarnings().size() + 
               report.getPreValidationWarnings().size() + 
               report.getSchemaValidationWarnings().size() + 
               report.getPostValidationWarnings().size();
    }
    
    private String getImpactLevelText(int level) {
        switch (level) {
            case 1: return "Low";
            case 2: return "Medium";
            case 3: return "High";
            default: return "Unknown";
        }
    }
    
    private String generateErrorWarningList(List<String> errors, List<String> warnings) {
        StringBuilder html = new StringBuilder();
        
        if (!errors.isEmpty()) {
            html.append("        <div class='error-list'>\n");
            for (String error : errors) {
                html.append("            <div class='error-item'>").append(escapeHtml(error)).append("</div>\n");
            }
            html.append("        </div>\n");
        }
        
        if (!warnings.isEmpty()) {
            html.append("        <div class='warning-list'>\n");
            for (String warning : warnings) {
                html.append("            <div class='warning-item'>").append(escapeHtml(warning)).append("</div>\n");
            }
            html.append("        </div>\n");
        }
        
        return html.toString();
    }
    
    private List<String> generateRecommendations(MigrationValidationReport report) {
        List<String> recommendations = new ArrayList<>();
        
        if (report.getOverallResult() == MigrationValidationFramework.ValidationResult.FAILURE) {
            recommendations.add("Address all critical errors before proceeding with migration");
            recommendations.add("Consider running migration in staging environment first");
        }
        
        if (getTotalErrorCount(report) > 0) {
            recommendations.add("Review and resolve all validation errors");
        }
        
        if (getTotalWarningCount(report) > 5) {
            recommendations.add("Consider addressing warnings to improve migration quality");
        }
        
        if (!report.getSchemaChanges().isEmpty()) {
            long highImpactChanges = report.getSchemaChanges().stream()
                .mapToInt(SchemaChange::getImpactLevel)
                .filter(level -> level >= 3)
                .count();
            
            if (highImpactChanges > 0) {
                recommendations.add("Review high-impact schema changes carefully");
                recommendations.add("Consider scheduling migration during maintenance window");
            }
        }
        
        if (report.getDataIntegrityResult() != null) {
            long failedChecks = report.getDataIntegrityResult().getCheckResults().stream()
                .mapToLong(check -> check.isPassed() ? 0 : 1).sum();
            
            if (failedChecks > 0) {
                recommendations.add("Address data integrity issues before migration");
            }
        }
        
        return recommendations;
    }
    
    private String escapeHtml(String text) {
        if (text == null) return "";
        return text.replace("&", "&amp;")
                  .replace("<", "&lt;")
                  .replace(">", "&gt;")
                  .replace("\"", "&quot;")
                  .replace("'", "&#39;");
    }
    
    private String escapeJson(String text) {
        if (text == null) return "";
        return text.replace("\\", "\\\\")
                  .replace("\"", "\\\"")
                  .replace("\n", "\\n")
                  .replace("\r", "\\r")
                  .replace("\t", "\\t");
    }
    
    private String listToJsonArray(List<String> list) {
        StringBuilder json = new StringBuilder();
        json.append("[");
        for (int i = 0; i < list.size(); i++) {
            json.append("\"").append(escapeJson(list.get(i))).append("\"");
            if (i < list.size() - 1) json.append(", ");
        }
        json.append("]");
        return json.toString();
    }
    
    private void writeListToFile(PrintWriter writer, List<String> items, String category) {
        if (!items.isEmpty()) {
            writer.println(category + ":");
            for (String item : items) {
                writer.println("  - " + item);
            }
            writer.println();
        }
    }
}

/**
 * Validation report summary
 */
class ValidationReportSummary {
    private LocalDateTime generatedAt;
    private Path reportDirectory;
    private Path htmlReportPath;
    private Path jsonReportPath;
    private Path csvReportPath;
    private Path executiveSummaryPath;
    private Path detailedLogsPath;
    
    // Getters and setters
    public LocalDateTime getGeneratedAt() { return generatedAt; }
    public void setGeneratedAt(LocalDateTime generatedAt) { this.generatedAt = generatedAt; }
    
    public Path getReportDirectory() { return reportDirectory; }
    public void setReportDirectory(Path reportDirectory) { this.reportDirectory = reportDirectory; }
    
    public Path getHtmlReportPath() { return htmlReportPath; }
    public void setHtmlReportPath(Path htmlReportPath) { this.htmlReportPath = htmlReportPath; }
    
    public Path getJsonReportPath() { return jsonReportPath; }
    public void setJsonReportPath(Path jsonReportPath) { this.jsonReportPath = jsonReportPath; }
    
    public Path getCsvReportPath() { return csvReportPath; }
    public void setCsvReportPath(Path csvReportPath) { this.csvReportPath = csvReportPath; }
    
    public Path getExecutiveSummaryPath() { return executiveSummaryPath; }
    public void setExecutiveSummaryPath(Path executiveSummaryPath) { this.executiveSummaryPath = executiveSummaryPath; }
    
    public Path getDetailedLogsPath() { return detailedLogsPath; }
    public void setDetailedLogsPath(Path detailedLogsPath) { this.detailedLogsPath = detailedLogsPath; }
}