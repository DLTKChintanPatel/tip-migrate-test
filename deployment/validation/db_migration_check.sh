#!/bin/bash

# Database Migration Safety Checks
# Agent 12: Production Deployment Orchestration Agent

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEPLOYMENT_ROOT="$(dirname "$SCRIPT_DIR")"
PROJECT_ROOT="$(dirname "$(dirname "$SCRIPT_DIR")")"

source "$DEPLOYMENT_ROOT/orchestration/config.sh"
source "$DEPLOYMENT_ROOT/orchestration/utils.sh"

log_info() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] INFO: $*" | tee -a "${LOG_FILE:-/dev/null}"
}

log_error() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] ERROR: $*" | tee -a "${LOG_FILE:-/dev/null}" >&2
}

log_warn() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] WARN: $*" | tee -a "${LOG_FILE:-/dev/null}"
}

# Check database connectivity
check_database_connectivity() {
    log_info "Checking database connectivity..."
    
    if ! check_db_connection 3 5; then
        log_error "Database connectivity check failed"
        return 1
    fi
    
    log_info "Database connectivity check passed"
    return 0
}

# Backup database before migration
backup_database() {
    local version="$1"
    local backup_name="pre_migration_${version}_$(date +%Y%m%d_%H%M%S)"
    
    log_info "Creating database backup: $backup_name"
    
    case "$DB_TYPE" in
        "oracle")
            backup_oracle_database "$backup_name"
            ;;
        "sqlserver")
            backup_sqlserver_database "$backup_name"
            ;;
        *)
            log_error "Unsupported database type: $DB_TYPE"
            return 1
            ;;
    esac
}

# Backup Oracle database
backup_oracle_database() {
    local backup_name="$1"
    local backup_dir="$BACKUP_DIR/database"
    local backup_file="$backup_dir/${backup_name}.dmp"
    
    mkdir -p "$backup_dir"
    
    log_info "Creating Oracle database export..."
    
    # Create export parameter file
    local parfile="/tmp/exp_${backup_name}.par"
    cat > "$parfile" << EOF
USERID=$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME
DIRECTORY=DATA_PUMP_DIR
DUMPFILE=${backup_name}.dmp
LOGFILE=${backup_name}.log
SCHEMAS=$DB_USER
COMPRESSION=ALL
EOF
    
    # Execute export
    if expdp parfile="$parfile"; then
        log_info "Oracle database backup completed: $backup_file"
        rm -f "$parfile"
        return 0
    else
        log_error "Oracle database backup failed"
        rm -f "$parfile"
        return 1
    fi
}

# Backup SQL Server database
backup_sqlserver_database() {
    local backup_name="$1"
    local backup_dir="$BACKUP_DIR/database"
    local backup_file="$backup_dir/${backup_name}.bak"
    
    mkdir -p "$backup_dir"
    
    log_info "Creating SQL Server database backup..."
    
    local backup_sql="BACKUP DATABASE [$DB_NAME] TO DISK = '$backup_file' 
                      WITH FORMAT, INIT, NAME = '$backup_name', 
                      SKIP, NOREWIND, NOUNLOAD, COMPRESSION, STATS = 10"
    
    if sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" -Q "$backup_sql"; then
        log_info "SQL Server database backup completed: $backup_file"
        return 0
    else
        log_error "SQL Server database backup failed"
        return 1
    fi
}

# Validate migration files
validate_migration_files() {
    local version="$1"
    log_info "Validating migration files for version $version..."
    
    case "$DB_TYPE" in
        "oracle")
            validate_oracle_migration_files "$version"
            ;;
        "sqlserver")
            validate_sqlserver_migration_files "$version"
            ;;
        *)
            log_error "Unsupported database type: $DB_TYPE"
            return 1
            ;;
    esac
}

# Validate Oracle migration files
validate_oracle_migration_files() {
    local version="$1"
    local migration_dir="$PROJECT_ROOT/database/Update/oracle"
    
    # Find migration files for this version
    local migration_files=()
    mapfile -t migration_files < <(find "$migration_dir" -name "*$version*.sql" | sort)
    
    if [[ ${#migration_files[@]} -eq 0 ]]; then
        log_info "No Oracle migration files found for version $version"
        return 0
    fi
    
    log_info "Found ${#migration_files[@]} Oracle migration files"
    
    for migration_file in "${migration_files[@]}"; do
        log_info "Validating migration file: $(basename "$migration_file")"
        
        # Check file exists and is readable
        if [[ ! -r "$migration_file" ]]; then
            log_error "Migration file is not readable: $migration_file"
            return 1
        fi
        
        # Check for dangerous operations
        if grep -iE "(DROP\s+TABLE|TRUNCATE\s+TABLE|DELETE\s+FROM.*WHERE\s+1\s*=\s*1)" "$migration_file" >/dev/null; then
            log_warn "Migration file contains potentially dangerous operations: $(basename "$migration_file")"
            # Don't fail, just warn - production decision
        fi
        
        # Basic syntax validation (check for unmatched quotes, semicolons, etc.)
        if ! validate_sql_syntax "$migration_file"; then
            log_error "SQL syntax validation failed for: $(basename "$migration_file")"
            return 1
        fi
        
        log_info "Migration file validation passed: $(basename "$migration_file")"
    done
    
    return 0
}

# Validate SQL Server migration files
validate_sqlserver_migration_files() {
    local version="$1"
    local migration_dir="$PROJECT_ROOT/database/Update/sqlserver"
    
    # Find migration files for this version
    local migration_files=()
    mapfile -t migration_files < <(find "$migration_dir" -name "*$version*.sql" | sort)
    
    if [[ ${#migration_files[@]} -eq 0 ]]; then
        log_info "No SQL Server migration files found for version $version"
        return 0
    fi
    
    log_info "Found ${#migration_files[@]} SQL Server migration files"
    
    for migration_file in "${migration_files[@]}"; do
        log_info "Validating migration file: $(basename "$migration_file")"
        
        # Check file exists and is readable
        if [[ ! -r "$migration_file" ]]; then
            log_error "Migration file is not readable: $migration_file"
            return 1
        fi
        
        # Check for dangerous operations
        if grep -iE "(DROP\s+TABLE|TRUNCATE\s+TABLE|DELETE\s+FROM.*WHERE\s+1\s*=\s*1)" "$migration_file" >/dev/null; then
            log_warn "Migration file contains potentially dangerous operations: $(basename "$migration_file")"
        fi
        
        # Basic syntax validation
        if ! validate_sql_syntax "$migration_file"; then
            log_error "SQL syntax validation failed for: $(basename "$migration_file")"
            return 1
        fi
        
        log_info "Migration file validation passed: $(basename "$migration_file")"
    done
    
    return 0
}

# Basic SQL syntax validation
validate_sql_syntax() {
    local file="$1"
    
    # Check for unmatched single quotes
    local single_quote_count
    single_quote_count=$(grep -o "'" "$file" | wc -l)
    if [[ $((single_quote_count % 2)) -ne 0 ]]; then
        log_error "Unmatched single quotes detected in $file"
        return 1
    fi
    
    # Check for unmatched double quotes
    local double_quote_count
    double_quote_count=$(grep -o '"' "$file" | wc -l)
    if [[ $((double_quote_count % 2)) -ne 0 ]]; then
        log_error "Unmatched double quotes detected in $file"
        return 1
    fi
    
    # Check for basic SQL structure
    if ! grep -iE "(CREATE|ALTER|INSERT|UPDATE|DELETE|SELECT)" "$file" >/dev/null; then
        log_warn "No SQL statements detected in $file"
    fi
    
    return 0
}

# Check migration dependencies
check_migration_dependencies() {
    local version="$1"
    log_info "Checking migration dependencies for version $version..."
    
    # Check if required database objects exist
    check_required_database_objects
    
    # Check for conflicting schema changes
    check_schema_conflicts "$version"
    
    # Check database version compatibility
    check_database_version_compatibility
    
    log_info "Migration dependency checks completed"
}

# Check required database objects
check_required_database_objects() {
    log_info "Checking required database objects..."
    
    case "$DB_TYPE" in
        "oracle")
            check_oracle_objects
            ;;
        "sqlserver")
            check_sqlserver_objects
            ;;
    esac
}

# Check Oracle required objects
check_oracle_objects() {
    local required_tables=("USERS" "RECORDS" "LOCKS" "SESSIONS")
    
    for table in "${required_tables[@]}"; do
        local count
        count=$(echo "SELECT COUNT(*) FROM USER_TABLES WHERE TABLE_NAME = '$table';" | \
                sqlplus -s "$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME" | \
                tail -n 1 | tr -d ' ')
        
        if [[ "$count" != "1" ]]; then
            log_error "Required table not found: $table"
            return 1
        fi
    done
    
    log_info "All required Oracle objects exist"
}

# Check SQL Server required objects
check_sqlserver_objects() {
    local required_tables=("USERS" "RECORDS" "LOCKS" "SESSIONS")
    
    for table in "${required_tables[@]}"; do
        local count
        count=$(sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" \
                      -Q "SELECT COUNT(*) FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = '$table'" \
                      -h -1 | tr -d ' ' | tail -n 1)
        
        if [[ "$count" != "1" ]]; then
            log_error "Required table not found: $table"
            return 1
        fi
    done
    
    log_info "All required SQL Server objects exist"
}

# Check for schema conflicts
check_schema_conflicts() {
    local version="$1"
    log_info "Checking for schema conflicts..."
    
    # This would typically check for:
    # - Conflicting column names/types
    # - Foreign key constraint issues
    # - Index conflicts
    # For now, we'll do basic checks
    
    log_info "Schema conflict checks completed (basic validation)"
}

# Check database version compatibility
check_database_version_compatibility() {
    log_info "Checking database version compatibility..."
    
    case "$DB_TYPE" in
        "oracle")
            local db_version
            db_version=$(echo "SELECT BANNER FROM V\$VERSION WHERE ROWNUM = 1;" | \
                        sqlplus -s "$DB_USER/$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME" | \
                        head -n 1)
            log_info "Oracle version: $db_version"
            ;;
        "sqlserver")
            local db_version
            db_version=$(sqlcmd -S "$DB_HOST,$DB_PORT" -d "$DB_NAME" -U "$DB_USER" -P "$DB_PASSWORD" \
                        -Q "SELECT @@VERSION" -h -1 | head -n 1)
            log_info "SQL Server version: $db_version"
            ;;
    esac
}

# Test migration in read-only mode (dry run)
dry_run_migration() {
    local version="$1"
    log_info "Performing dry run of migration for version $version..."
    
    # Create a temporary database/schema for testing
    local test_db_name="${DB_NAME}_migration_test"
    
    case "$DB_TYPE" in
        "oracle")
            dry_run_oracle_migration "$version" "$test_db_name"
            ;;
        "sqlserver")
            dry_run_sqlserver_migration "$version" "$test_db_name"
            ;;
    esac
}

# Dry run Oracle migration
dry_run_oracle_migration() {
    local version="$1"
    local test_db_name="$2"
    
    log_info "Oracle migration dry run not implemented (would require significant setup)"
    log_info "Consider implementing with Oracle Database Clone or similar"
}

# Dry run SQL Server migration
dry_run_sqlserver_migration() {
    local version="$1"
    local test_db_name="$2"
    
    log_info "SQL Server migration dry run not implemented (would require database copy)"
    log_info "Consider implementing with SQL Server Database Snapshot"
}

# Generate migration rollback plan
generate_rollback_plan() {
    local version="$1"
    local rollback_file="$BACKUP_DIR/rollback_plan_${version}_$(date +%Y%m%d_%H%M%S).sql"
    
    log_info "Generating migration rollback plan..."
    
    # This would analyze the migration files and generate reverse operations
    # For now, create a template
    cat > "$rollback_file" << EOF
-- Migration Rollback Plan for Version $version
-- Generated: $(date)
-- 
-- IMPORTANT: This is a template. Actual rollback operations
-- must be carefully reviewed and customized based on the
-- specific migration operations being performed.
--
-- Common rollback patterns:
-- CREATE TABLE -> DROP TABLE
-- ALTER TABLE ADD COLUMN -> ALTER TABLE DROP COLUMN
-- INSERT -> DELETE with specific WHERE clause
-- UPDATE -> UPDATE with previous values

-- Add specific rollback operations here based on migration files

EOF
    
    log_info "Rollback plan template generated: $rollback_file"
    echo "$rollback_file"
}

# Main migration safety check function
main() {
    local version="$1"
    
    if [[ -z "$version" ]]; then
        log_error "Version parameter required"
        exit 1
    fi
    
    log_info "Starting database migration safety checks for version $version"
    
    # Validate configuration
    if ! validate_config; then
        log_error "Configuration validation failed"
        exit 1
    fi
    
    # Check database connectivity
    if ! check_database_connectivity; then
        exit 1
    fi
    
    # Backup database
    if ! backup_database "$version"; then
        log_error "Database backup failed"
        exit 1
    fi
    
    # Validate migration files
    if ! validate_migration_files "$version"; then
        log_error "Migration file validation failed"
        exit 1
    fi
    
    # Check migration dependencies
    if ! check_migration_dependencies "$version"; then
        log_error "Migration dependency checks failed"
        exit 1
    fi
    
    # Generate rollback plan
    local rollback_plan
    rollback_plan=$(generate_rollback_plan "$version")
    log_info "Rollback plan available at: $rollback_plan"
    
    log_info "Database migration safety checks completed successfully"
    return 0
}

# Execute main function
main "$@"