package com.tiptech.migration.validation;

import java.nio.file.*;
import java.util.Properties;

/**
 * Comprehensive example demonstrating the Database Migration Validation Framework
 * This example shows how to use all components of the validation system
 */
public class MigrationValidationExample {
    
    public static void main(String[] args) {
        try {
            // Example 1: Oracle database migration validation
            runOracleValidationExample();
            
            // Example 2: SQL Server database migration validation
            runSqlServerValidationExample();
            
            // Example 3: Zero-downtime deployment example
            runZeroDowntimeDeploymentExample();
            
            System.out.println("All examples completed successfully!");
            
        } catch (Exception e) {
            System.err.println("Example execution failed: " + e.getMessage());
            e.printStackTrace();
        }
    }
    
    /**
     * Example: Oracle database migration validation
     */
    public static void runOracleValidationExample() throws Exception {
        System.out.println("=== Oracle Database Migration Validation Example ===");
        
        // Configure validation settings
        Properties config = new Properties();
        config.setProperty("db.host", "localhost");
        config.setProperty("db.port", "1521");
        config.setProperty("db.database", "TIPDB");
        config.setProperty("db.username", "tip_user");
        config.setProperty("db.password", "tip_password");
        config.setProperty("log.directory", "./logs/oracle-validation");
        config.setProperty("staging.enabled", "true");
        config.setProperty("staging.host", "staging-oracle.company.com");
        config.setProperty("staging.port", "1521");
        config.setProperty("staging.database", "TIPDB_STAGING");
        config.setProperty("staging.username", "tip_staging");
        config.setProperty("staging.password", "staging_password");
        config.setProperty("hibernate.config.path", "./config/hibernate.cfg.xml");
        config.setProperty("zero.downtime.enabled", "true");
        
        ValidationConfig validationConfig = new ValidationConfig(config);
        
        // Initialize validation framework
        try (MigrationValidationFramework validator = new MigrationValidationFramework(
            MigrationValidationFramework.DatabaseType.ORACLE, validationConfig)) {
            
            // Path to migration scripts
            Path migrationPath = Paths.get("./database/Update/oracle");
            
            // Execute comprehensive validation
            MigrationValidationReport report = validator.validateMigration(migrationPath);
            
            // Generate reports
            ValidationReportGenerator reportGenerator = new ValidationReportGenerator(
                Paths.get("./reports/oracle-validation"), 
                new MigrationLogger(Paths.get("./logs/oracle-validation"))
            );
            
            ValidationReportSummary reportSummary = reportGenerator.generateReport(report);
            
            // Print results
            printValidationResults("Oracle", report, reportSummary);
        }
    }
    
    /**
     * Example: SQL Server database migration validation
     */
    public static void runSqlServerValidationExample() throws Exception {
        System.out.println("\n=== SQL Server Database Migration Validation Example ===");
        
        // Configure validation settings
        Properties config = new Properties();
        config.setProperty("db.host", "localhost");
        config.setProperty("db.port", "1433");
        config.setProperty("db.database", "TIPDB");
        config.setProperty("db.username", "tip_user");
        config.setProperty("db.password", "tip_password");
        config.setProperty("log.directory", "./logs/sqlserver-validation");
        config.setProperty("staging.enabled", "true");
        config.setProperty("staging.host", "staging-sqlserver.company.com");
        config.setProperty("staging.port", "1433");
        config.setProperty("staging.database", "TIPDB_STAGING");
        config.setProperty("staging.username", "tip_staging");
        config.setProperty("staging.password", "staging_password");
        config.setProperty("hibernate.config.path", "./config/hibernate.cfg.xml");
        config.setProperty("zero.downtime.enabled", "true");
        
        ValidationConfig validationConfig = new ValidationConfig(config);
        
        // Initialize validation framework
        try (MigrationValidationFramework validator = new MigrationValidationFramework(
            MigrationValidationFramework.DatabaseType.SQLSERVER, validationConfig)) {
            
            // Path to migration scripts
            Path migrationPath = Paths.get("./database/Update/sqlserver");
            
            // Execute comprehensive validation
            MigrationValidationReport report = validator.validateMigration(migrationPath);
            
            // Generate reports
            ValidationReportGenerator reportGenerator = new ValidationReportGenerator(
                Paths.get("./reports/sqlserver-validation"), 
                new MigrationLogger(Paths.get("./logs/sqlserver-validation"))
            );
            
            ValidationReportSummary reportSummary = reportGenerator.generateReport(report);
            
            // Print results
            printValidationResults("SQL Server", report, reportSummary);
        }
    }
    
    /**
     * Example: Zero-downtime deployment
     */
    public static void runZeroDowntimeDeploymentExample() throws Exception {
        System.out.println("\n=== Zero-Downtime Deployment Example ===");
        
        // Configure validation settings for production deployment
        Properties config = new Properties();
        config.setProperty("db.host", "production-oracle.company.com");
        config.setProperty("db.port", "1521");
        config.setProperty("db.database", "TIPDB_PROD");
        config.setProperty("db.username", "tip_prod");
        config.setProperty("db.password", "prod_password");
        config.setProperty("log.directory", "./logs/production-deployment");
        config.setProperty("zero.downtime.enabled", "true");
        config.setProperty("timeout.seconds", "600"); // 10 minutes for production
        config.setProperty("max.retries", "3");
        
        ValidationConfig validationConfig = new ValidationConfig(config);
        MigrationLogger logger = new MigrationLogger(Paths.get("./logs/production-deployment"));
        
        // Initialize zero-downtime deployment manager
        // Note: This would require a real database connection in practice
        // ZeroDowntimeDeploymentManager deploymentManager = new ZeroDowntimeDeploymentManager(
        //     connection, MigrationValidationFramework.DatabaseType.ORACLE, validationConfig, logger
        // );
        
        // Path to migration scripts
        Path migrationPath = Paths.get("./database/Update/oracle");
        
        // Execute zero-downtime deployment
        // DeploymentResult deploymentResult = deploymentManager.executeZeroDowntimeDeployment(migrationPath);
        
        // Generate production deployment scripts
        ProductionDeploymentScriptGenerator scriptGenerator = new ProductionDeploymentScriptGenerator(
            MigrationValidationFramework.DatabaseType.ORACLE, logger
        );
        
        // Create a sample validation report for script generation
        MigrationValidationReport sampleReport = createSampleValidationReport();
        
        ProductionDeploymentScripts deploymentScripts = scriptGenerator.generateDeploymentScripts(
            migrationPath, sampleReport
        );
        
        // Save deployment scripts
        saveDeploymentScripts(deploymentScripts);
        
        System.out.println("Zero-downtime deployment scripts generated successfully!");
        
        logger.close();
    }
    
    /**
     * Prints validation results summary
     */
    private static void printValidationResults(String databaseType, MigrationValidationReport report, 
                                             ValidationReportSummary reportSummary) {
        System.out.println("\n" + databaseType + " Validation Results:");
        System.out.println("Overall Result: " + report.getOverallResult());
        System.out.println("Duration: " + calculateDuration(report.getStartTime(), report.getEndTime()));
        System.out.println("Schema Changes: " + report.getSchemaChanges().size());
        System.out.println("Total Errors: " + getTotalErrorCount(report));
        System.out.println("Total Warnings: " + getTotalWarningCount(report));
        
        System.out.println("\nGenerated Reports:");
        System.out.println("- HTML Report: " + reportSummary.getHtmlReportPath());
        System.out.println("- JSON Report: " + reportSummary.getJsonReportPath());
        System.out.println("- CSV Summary: " + reportSummary.getCsvReportPath());
        System.out.println("- Executive Summary: " + reportSummary.getExecutiveSummaryPath());
        System.out.println("- Detailed Logs: " + reportSummary.getDetailedLogsPath());
        
        if (report.getOverallResult() == MigrationValidationFramework.ValidationResult.SUCCESS) {
            System.out.println("\n✅ Migration validation PASSED - Safe to deploy to production");
        } else if (report.getOverallResult() == MigrationValidationFramework.ValidationResult.WARNING) {
            System.out.println("\n⚠️ Migration validation PASSED with warnings - Review before deployment");
        } else {
            System.out.println("\n❌ Migration validation FAILED - Do NOT deploy to production");
        }
    }
    
    /**
     * Creates a sample validation report for demonstration
     */
    private static MigrationValidationReport createSampleValidationReport() {
        MigrationValidationReport report = new MigrationValidationReport();
        report.setMigrationPath(Paths.get("./database/Update/oracle"));
        report.setDatabaseType(MigrationValidationFramework.DatabaseType.ORACLE);
        report.setStartTime(java.time.LocalDateTime.now().minusMinutes(30));
        report.setEndTime(java.time.LocalDateTime.now());
        report.setOverallResult(MigrationValidationFramework.ValidationResult.SUCCESS);
        report.setRollbackPoint("ROLLBACK_20250730_120000");
        
        // Add some sample schema changes
        SchemaChange change1 = new SchemaChange("ALTER", "TABLE", "USER_ACCOUNTS", "Add new column: last_login_date");
        change1.setImpactLevel(1);
        report.getSchemaChanges().add(change1);
        
        SchemaChange change2 = new SchemaChange("CREATE", "INDEX", "IDX_USER_LAST_LOGIN", "Create index on last_login_date");
        change2.setImpactLevel(1);
        report.getSchemaChanges().add(change2);
        
        return report;
    }
    
    /**
     * Saves deployment scripts to files
     */
    private static void saveDeploymentScripts(ProductionDeploymentScripts scripts) throws Exception {
        Path scriptsDir = Paths.get("./deployment-scripts");
        Files.createDirectories(scriptsDir);
        
        Files.writeString(scriptsDir.resolve("01-pre-deployment.sql"), scripts.getPreDeploymentScript());
        Files.writeString(scriptsDir.resolve("02-main-deployment.sql"), scripts.getMainDeploymentScript());
        Files.writeString(scriptsDir.resolve("03-post-deployment.sql"), scripts.getPostDeploymentScript());
        Files.writeString(scriptsDir.resolve("04-rollback.sql"), scripts.getRollbackScript());
        Files.writeString(scriptsDir.resolve("05-validation.sql"), scripts.getValidationScript());
        
        System.out.println("Deployment scripts saved to: " + scriptsDir);
    }
    
    // Helper methods
    private static String calculateDuration(java.time.LocalDateTime start, java.time.LocalDateTime end) {
        if (start == null || end == null) return "Unknown";
        
        long seconds = java.time.Duration.between(start, end).getSeconds();
        return seconds + " seconds";
    }
    
    private static int getTotalErrorCount(MigrationValidationReport report) {
        return report.getErrors().size() + 
               report.getPreValidationErrors().size() + 
               report.getSchemaValidationErrors().size() + 
               report.getPostValidationErrors().size();
    }
    
    private static int getTotalWarningCount(MigrationValidationReport report) {
        return report.getWarnings().size() + 
               report.getPreValidationWarnings().size() + 
               report.getSchemaValidationWarnings().size() + 
               report.getPostValidationWarnings().size();
    }
}

/**
 * Configuration example showing all available settings
 */
class ConfigurationExample {
    
    public static Properties createOracleConfiguration() {
        Properties config = new Properties();
        
        // Database connection settings
        config.setProperty("db.host", "oracle-server.company.com");
        config.setProperty("db.port", "1521");
        config.setProperty("db.database", "TIPDB");
        config.setProperty("db.username", "tip_user");
        config.setProperty("db.password", "secure_password");
        
        // Logging settings
        config.setProperty("log.directory", "./logs/oracle-validation");
        
        // Staging environment settings
        config.setProperty("staging.enabled", "true");
        config.setProperty("staging.host", "oracle-staging.company.com");
        config.setProperty("staging.port", "1521");
        config.setProperty("staging.database", "TIPDB_STAGING");
        config.setProperty("staging.username", "tip_staging");
        config.setProperty("staging.password", "staging_password");
        config.setProperty("staging.copy.prod.data", "true");
        config.setProperty("staging.data.subset.query", "./config/staging-data-subset.sql");
        
        // Hibernate configuration
        config.setProperty("hibernate.config.path", "./config/hibernate.cfg.xml");
        
        // Performance and reliability settings
        config.setProperty("timeout.seconds", "300");
        config.setProperty("max.retries", "3");
        config.setProperty("zero.downtime.enabled", "true");
        
        return config;
    }
    
    public static Properties createSqlServerConfiguration() {
        Properties config = new Properties();
        
        // Database connection settings
        config.setProperty("db.host", "sqlserver.company.com");
        config.setProperty("db.port", "1433");
        config.setProperty("db.database", "TIPDB");
        config.setProperty("db.username", "tip_user");
        config.setProperty("db.password", "secure_password");
        
        // Logging settings
        config.setProperty("log.directory", "./logs/sqlserver-validation");
        
        // Staging environment settings (optional)
        config.setProperty("staging.enabled", "false");
        
        // Hibernate configuration
        config.setProperty("hibernate.config.path", "./config/hibernate.cfg.xml");
        
        // Performance and reliability settings
        config.setProperty("timeout.seconds", "600");
        config.setProperty("max.retries", "5");
        config.setProperty("zero.downtime.enabled", "false");
        
        return config;
    }
}

/**
 * Best practices and usage guidelines
 */
class BestPracticesGuide {
    
    /**
     * Best practices for using the Migration Validation Framework
     */
    public static void printBestPractices() {
        System.out.println("=== DATABASE MIGRATION VALIDATION BEST PRACTICES ===\n");
        
        System.out.println("1. PRE-VALIDATION CHECKLIST:");
        System.out.println("   ✓ Backup production database before validation");
        System.out.println("   ✓ Ensure staging environment mirrors production");
        System.out.println("   ✓ Review all migration scripts manually");
        System.out.println("   ✓ Validate SQL syntax in development environment");
        System.out.println("   ✓ Check for proper script naming and sequencing\n");
        
        System.out.println("2. VALIDATION EXECUTION:");
        System.out.println("   ✓ Always run validation in staging before production");
        System.out.println("   ✓ Enable comprehensive logging for audit trails");
        System.out.println("   ✓ Use zero-downtime deployment for critical systems");
        System.out.println("   ✓ Monitor system resources during validation");
        System.out.println("   ✓ Validate Hibernate mappings after schema changes\n");
        
        System.out.println("3. POST-VALIDATION ACTIONS:");
        System.out.println("   ✓ Review all validation reports thoroughly");
        System.out.println("   ✓ Address all errors before production deployment");
        System.out.println("   ✓ Document any warnings and their impact");
        System.out.println("   ✓ Generate and review rollback procedures");
        System.out.println("   ✓ Schedule deployment during maintenance windows\n");
        
        System.out.println("4. PRODUCTION DEPLOYMENT:");
        System.out.println("   ✓ Execute pre-deployment scripts first");
        System.out.println("   ✓ Monitor system performance during deployment");
        System.out.println("   ✓ Validate data integrity after deployment");
        System.out.println("   ✓ Execute post-deployment verification scripts");
        System.out.println("   ✓ Keep rollback scripts ready for immediate use\n");
        
        System.out.println("5. EMERGENCY PROCEDURES:");
        System.out.println("   ✓ Have rollback procedures tested and ready");
        System.out.println("   ✓ Maintain communication channels during deployment");
        System.out.println("   ✓ Monitor application functionality post-deployment");
        System.out.println("   ✓ Have database administrator on standby");
        System.out.println("   ✓ Document all issues and resolutions\n");
    }
    
    /**
     * Common pitfalls to avoid
     */
    public static void printCommonPitfalls() {
        System.out.println("=== COMMON PITFALLS TO AVOID ===\n");
        
        System.out.println("❌ NEVER skip validation in staging environment");
        System.out.println("❌ NEVER deploy without proper rollback procedures");
        System.out.println("❌ NEVER ignore warnings in validation reports");
        System.out.println("❌ NEVER execute migrations without proper backups");
        System.out.println("❌ NEVER skip data integrity verification");
        System.out.println("❌ NEVER deploy during peak business hours without approval");
        System.out.println("❌ NEVER modify migration scripts after validation");
        System.out.println("❌ NEVER skip Hibernate mapping validation");
        System.out.println("❌ NEVER deploy without testing rollback procedures");
        System.out.println("❌ NEVER ignore performance impact warnings\n");
    }
}

/**
 * Troubleshooting guide for common issues
 */
class TroubleshootingGuide {
    
    public static void printTroubleshootingGuide() {
        System.out.println("=== TROUBLESHOOTING GUIDE ===\n");
        
        System.out.println("ISSUE: Database connection failures");
        System.out.println("SOLUTION:");
        System.out.println("  - Verify database server connectivity");
        System.out.println("  - Check username/password credentials");
        System.out.println("  - Validate database service is running");
        System.out.println("  - Check firewall and network settings\n");
        
        System.out.println("ISSUE: Staging environment validation failures");
        System.out.println("SOLUTION:");
        System.out.println("  - Ensure staging environment matches production schema");
        System.out.println("  - Verify staging data is representative");
        System.out.println("  - Check staging environment resources");
        System.out.println("  - Validate staging configuration settings\n");
        
        System.out.println("ISSUE: Hibernate mapping validation errors");
        System.out.println("SOLUTION:");
        System.out.println("  - Verify hibernate.cfg.xml path is correct");
        System.out.println("  - Check entity mapping files are accessible");
        System.out.println("  - Validate annotation-based mappings");
        System.out.println("  - Ensure schema changes match entity definitions\n");
        
        System.out.println("ISSUE: Data integrity validation failures");
        System.out.println("SOLUTION:");
        System.out.println("  - Check for orphaned foreign key references");
        System.out.println("  - Validate constraint definitions");
        System.out.println("  - Verify data migration completeness");
        System.out.println("  - Check for duplicate key violations\n");
        
        System.out.println("ISSUE: Performance degradation warnings");
        System.out.println("SOLUTION:");
        System.out.println("  - Review query execution plans");
        System.out.println("  - Check index effectiveness");
        System.out.println("  - Validate statistics are up to date");
        System.out.println("  - Consider query optimization\n");
    }
}