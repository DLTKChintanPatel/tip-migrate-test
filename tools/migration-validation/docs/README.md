# Database Migration Validation Framework

A comprehensive framework for validating database schema migrations across Oracle and SQL Server environments with rollback procedures, data integrity verification, and zero-downtime deployment capabilities.

## Overview

The Database Migration Validation Framework provides enterprise-grade validation for database migrations, ensuring safe and reliable schema evolution without breaking existing functionality. It supports both Oracle and SQL Server databases with comprehensive validation, reporting, and deployment capabilities.

## Features

### Core Validation Features
- **Pre-migration validation** - SQL syntax validation, connectivity checks, schema state validation
- **Schema change analysis** - Comprehensive analysis of all schema modifications
- **Data integrity verification** - Multi-threaded integrity checks with business rule validation
- **Staging environment testing** - Full migration testing in isolated staging environment
- **Hibernate mapping validation** - Ensures ORM compatibility after schema changes
- **Zero-downtime deployment** - Production deployment with minimal service interruption
- **Comprehensive rollback procedures** - Automated rollback generation and validation

### Database Support
- **Oracle Database** - Full support for Oracle 11g, 12c, 18c, 19c, and 21c
- **SQL Server** - Full support for SQL Server 2016, 2017, 2019, and 2022
- **Cross-platform compatibility** - Works on Windows, Linux, and macOS

### Reporting and Monitoring
- **HTML reports** - Comprehensive interactive reports with detailed analysis
- **JSON exports** - Machine-readable reports for integration with CI/CD pipelines
- **CSV summaries** - Executive summaries for stakeholder reporting
- **Real-time logging** - Detailed logging with configurable levels
- **Performance monitoring** - Query performance analysis and optimization recommendations

## Architecture

### Core Components

```
MigrationValidationFramework
├── ValidationConfig - Configuration management
├── RollbackManager - Rollback point creation and management
├── DataIntegrityVerifier - Multi-threaded data integrity validation
├── StagingEnvironmentValidator - Staging environment testing
├── HibernateMappingValidator - ORM compatibility validation
├── SchemaChangeAnalyzer - Schema change detection and analysis
├── MigrationExecutor - Migration execution with monitoring
├── ZeroDowntimeDeploymentManager - Zero-downtime production deployment
├── ProductionDeploymentScriptGenerator - Deployment script generation
└── ValidationReportGenerator - Comprehensive report generation
```

### Validation Flow

1. **Pre-Migration Validation**
   - SQL syntax validation
   - Database connectivity verification
   - Schema state validation
   - Conflict detection

2. **Rollback Point Creation**
   - Database savepoint creation
   - Schema snapshot capture
   - Rollback script generation
   - Data checksum calculation

3. **Schema Change Analysis**
   - Migration file parsing
   - Change impact assessment
   - Dependency analysis
   - Risk evaluation

4. **Staging Environment Testing** (Optional)
   - Staging environment preparation
   - Data subset migration
   - Full migration execution
   - Result validation

5. **Data Integrity Verification**
   - Primary key integrity
   - Foreign key integrity
   - Constraint validation
   - Business rule verification
   - Cross-table consistency

6. **Hibernate Mapping Validation**
   - Entity-table mapping validation
   - Property-column mapping validation
   - Relationship mapping validation
   - Type compatibility validation

7. **Report Generation**
   - HTML interactive reports
   - JSON machine-readable exports
   - CSV executive summaries
   - Detailed audit logs

## Quick Start

### Prerequisites

- Java 11 or higher
- Oracle JDBC driver (for Oracle databases)
- SQL Server JDBC driver (for SQL Server databases)
- Database connectivity to target and staging environments
- Sufficient privileges for schema validation and modification

### Basic Usage

#### Oracle Database Validation

```java
// Configure validation settings
Properties config = new Properties();
config.setProperty("db.host", "oracle-server.company.com");
config.setProperty("db.port", "1521");
config.setProperty("db.database", "TIPDB");
config.setProperty("db.username", "tip_user");
config.setProperty("db.password", "secure_password");
config.setProperty("log.directory", "./logs/oracle-validation");

ValidationConfig validationConfig = new ValidationConfig(config);

// Initialize validation framework
try (MigrationValidationFramework validator = new MigrationValidationFramework(
    MigrationValidationFramework.DatabaseType.ORACLE, validationConfig)) {
    
    // Execute validation
    Path migrationPath = Paths.get("./database/Update/oracle");
    MigrationValidationReport report = validator.validateMigration(migrationPath);
    
    // Generate reports
    ValidationReportGenerator reportGenerator = new ValidationReportGenerator(
        Paths.get("./reports"), new MigrationLogger(Paths.get("./logs"))
    );
    ValidationReportSummary reportSummary = reportGenerator.generateReport(report);
    
    // Check results
    if (report.getOverallResult() == ValidationResult.SUCCESS) {
        System.out.println("✅ Migration validation PASSED - Safe to deploy");
    } else {
        System.out.println("❌ Migration validation FAILED - Review issues");
    }
}
```

#### SQL Server Database Validation

```java
// Configure validation settings
Properties config = new Properties();
config.setProperty("db.host", "sqlserver.company.com");
config.setProperty("db.port", "1433");
config.setProperty("db.database", "TIPDB");
config.setProperty("db.username", "tip_user");
config.setProperty("db.password", "secure_password");

ValidationConfig validationConfig = new ValidationConfig(config);

// Initialize validation framework
try (MigrationValidationFramework validator = new MigrationValidationFramework(
    MigrationValidationFramework.DatabaseType.SQLSERVER, validationConfig)) {
    
    // Execute validation
    Path migrationPath = Paths.get("./database/Update/sqlserver");
    MigrationValidationReport report = validator.validateMigration(migrationPath);
    
    // Process results...
}
```

### Using Shell Scripts

The framework includes convenient shell scripts for common operations:

#### Oracle Migration Validation
```bash
./tools/migration-validation/scripts/validate-oracle-migration.sh
```

#### SQL Server Migration Validation
```bash
./tools/migration-validation/scripts/validate-sqlserver-migration.sh
```

## Configuration

### Configuration Files

Configuration is managed through properties files located in the `config/` directory:

- `oracle-validation.properties` - Oracle database configuration
- `sqlserver-validation.properties` - SQL Server database configuration

### Key Configuration Options

```properties
# Database Connection
db.host=localhost
db.port=1521
db.database=TIPDB
db.username=tip_user
db.password=tip_password

# Staging Environment
staging.enabled=true
staging.host=staging-server.company.com
staging.copy.prod.data=true

# Validation Settings
timeout.seconds=300
max.retries=3
zero.downtime.enabled=true

# Performance Settings
integrity.check.parallel.threads=4
query.timeout.seconds=30
connection.pool.size=5

# Report Generation
report.output.directory=./reports
report.formats=HTML,JSON,CSV
```

## Advanced Features

### Zero-Downtime Deployment

The framework supports zero-downtime deployments for critical production systems:

```java
ZeroDowntimeDeploymentManager deploymentManager = new ZeroDowntimeDeploymentManager(
    connection, databaseType, config, logger
);

DeploymentResult result = deploymentManager.executeZeroDowntimeDeployment(migrationPath);
```

### Staging Environment Testing

Enable comprehensive staging environment testing:

```properties
staging.enabled=true
staging.host=staging-oracle.company.com
staging.copy.prod.data=true
staging.data.subset.query=./config/staging-subset.sql
```

### Custom Data Integrity Checks

Extend the framework with custom integrity checks:

```java
public class CustomIntegrityCheck extends IntegrityCheckResult {
    // Custom validation logic
}
```

## Report Types

### HTML Reports
Interactive web-based reports with:
- Executive summary dashboard
- Detailed validation results
- Schema change analysis
- Error and warning details
- Performance metrics
- Recommendations

### JSON Reports
Machine-readable reports for:
- CI/CD pipeline integration
- Automated processing
- Custom reporting tools
- API integrations

### CSV Summaries
Executive summaries for:
- Stakeholder reporting
- Trend analysis
- Compliance documentation
- Management dashboards

## Best Practices

### Pre-Validation Checklist
- ✅ Backup production database
- ✅ Ensure staging environment mirrors production
- ✅ Review all migration scripts manually
- ✅ Validate SQL syntax in development
- ✅ Check script naming and sequencing

### Validation Execution
- ✅ Always run validation in staging first
- ✅ Enable comprehensive logging
- ✅ Use zero-downtime for critical systems
- ✅ Monitor system resources
- ✅ Validate Hibernate mappings

### Post-Validation Actions
- ✅ Review all validation reports
- ✅ Address all errors before production
- ✅ Document warnings and impact
- ✅ Generate rollback procedures
- ✅ Schedule during maintenance windows

## Troubleshooting

### Common Issues

#### Database Connection Failures
- Verify server connectivity
- Check credentials
- Validate service status
- Review firewall settings

#### Staging Validation Failures
- Ensure staging matches production schema
- Verify representative test data
- Check staging resources
- Validate configuration

#### Hibernate Mapping Errors
- Verify hibernate.cfg.xml path
- Check entity mapping files
- Validate annotations
- Ensure schema compatibility

#### Performance Issues
- Review query execution plans
- Check index effectiveness
- Update database statistics
- Consider query optimization

## Support and Documentation

### Additional Resources
- [Installation Guide](./INSTALLATION.md)
- [Configuration Reference](./CONFIGURATION.md)
- [API Documentation](./API.md)
- [Troubleshooting Guide](./TROUBLESHOOTING.md)
- [Best Practices](./BEST_PRACTICES.md)

### Getting Help
- Review validation reports for detailed error information
- Check log files for execution details
- Consult troubleshooting guide for common issues
- Contact support team for assistance

## License

This framework is part of the TIP system database migration validation agent and is subject to the project's licensing terms.

## Version History

- **v1.0.0** - Initial release with Oracle and SQL Server support
- Comprehensive validation framework
- Zero-downtime deployment capabilities
- Advanced reporting and monitoring
- Staging environment testing
- Hibernate mapping validation

---

*Generated by Database Migration Validation Framework v1.0.0*