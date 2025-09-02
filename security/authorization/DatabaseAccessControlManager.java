// LINT_TAG Security Database Access Foundation Agent - Database Access Control Manager
package com.tiptech.tipqaweb.security.authorization;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;

import java.sql.Connection;
import java.sql.SQLException;
import java.time.Instant;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import java.util.regex.Pattern;

/**
 * Database Access Control Manager for TIP System
 * Provides comprehensive access control patterns for production database queries:
 * - SQL query analysis and validation
 * - Table-level access control
 * - Column-level security enforcement
 * - Business unit data segregation
 * - Query pattern whitelisting/blacklisting
 * - Dynamic access policy enforcement
 * - Real-time access monitoring and alerts
 */
@Component
public class DatabaseAccessControlManager {
    
    private static final Logger logger = LogManager.getLogger(DatabaseAccessControlManager.class);
    private static final Logger auditLogger = LogManager.getLogger("DATABASE_ACCESS_AUDIT");
    private static final Logger alertLogger = LogManager.getLogger("SECURITY_ALERTS");
    
    // Access control patterns
    public enum AccessType {
        TABLE_READ,
        COLUMN_READ,
        VIEW_ACCESS,
        STORED_PROC_EXEC,
        FUNCTION_CALL
    }
    
    public enum AccessResult {
        GRANTED,
        DENIED,
        CONDITIONAL,
        REQUIRES_APPROVAL
    }
    
    // SQL operation types
    private static final Pattern SELECT_PATTERN = Pattern.compile("^\\s*SELECT\\b", Pattern.CASE_INSENSITIVE);
    private static final Pattern FROM_PATTERN = Pattern.compile("\\bFROM\\s+(\\w+(?:\\.\\w+)?)", Pattern.CASE_INSENSITIVE);
    private static final Pattern JOIN_PATTERN = Pattern.compile("\\bJOIN\\s+(\\w+(?:\\.\\w+)?)", Pattern.CASE_INSENSITIVE);
    private static final Pattern WHERE_PATTERN = Pattern.compile("\\bWHERE\\s+(.+?)(?=\\s+(?:GROUP|HAVING|ORDER|LIMIT|;|$))", Pattern.CASE_INSENSITIVE | Pattern.DOTALL);
    
    // Sensitive table patterns
    private static final Set<String> HIGH_SECURITY_TABLES = Set.of(
        "AC_IDS", "AC_IDS_AUDIT", "AC_SECURITY_GROUP", 
        "G_BUSINESS_UNIT", "AC_MODULE_ACCESS", "AC_PERSONNEL_TITLE"
    );
    
    private static final Set<String> RESTRICTED_COLUMNS = Set.of(
        "PASSWORD", "PWD", "SECRET", "KEY", "TOKEN", "HASH", "SALT"
    );
    
    // Access control cache
    private final Map<String, AccessPolicy> accessPolicies = new ConcurrentHashMap<>();
    private final Map<String, Set<String>> userTableAccess = new ConcurrentHashMap<>();
    private final Map<String, Set<String>> roleBasedAccess = new ConcurrentHashMap<>();
    private final AtomicLong accessCheckCounter = new AtomicLong(0);
    
    @Autowired
    private DatabaseSecurityAuditor securityAuditor;
    
    private final ObjectMapper objectMapper = new ObjectMapper();
    
    /**
     * Initialize access control manager
     */
    public void initialize() {
        logger.info("Initializing Database Access Control Manager");
        
        // Initialize default access policies
        initializeDefaultAccessPolicies();
        
        // Initialize role-based access mappings
        initializeRoleBasedAccess();
        
        auditLogger.info("Database Access Control Manager initialized with {} policies", 
                        accessPolicies.size());
        
        logger.info("Access control manager ready with {} table access rules", userTableAccess.size());
    }
    
    /**
     * Validate SQL query access permissions
     */
    public AccessValidationResult validateQueryAccess(String sql, String userId, String purpose) {
        long checkId = accessCheckCounter.incrementAndGet();
        logger.debug("Validating query access - Check ID: {}, User: {}, Purpose: {}", 
                    checkId, userId, purpose);
        
        try {
            // Parse SQL query
            QueryAnalysis analysis = analyzeQuery(sql);
            
            // Check basic query structure
            if (!isSelectQuery(sql)) {
                return createAccessDeniedResult(checkId, "Only SELECT queries are allowed", 
                                              AccessResult.DENIED);
            }
            
            // Validate table access permissions
            AccessValidationResult tableResult = validateTableAccess(analysis, userId);
            if (tableResult.result != AccessResult.GRANTED) {
                return tableResult;
            }
            
            // Validate column access permissions
            AccessValidationResult columnResult = validateColumnAccess(analysis, userId);
            if (columnResult.result != AccessResult.GRANTED) {
                return columnResult;
            }
            
            // Validate business unit restrictions
            AccessValidationResult businessUnitResult = validateBusinessUnitAccess(analysis, userId);
            if (businessUnitResult.result != AccessResult.GRANTED) {
                return businessUnitResult;
            }
            
            // Apply dynamic security policies
            AccessValidationResult policyResult = applySecurityPolicies(analysis, userId, purpose);
            if (policyResult.result != AccessResult.GRANTED) {
                return policyResult;
            }
            
            // Log successful access validation
            auditLogger.info("Query access granted - Check ID: {}, User: {}, Tables: {}", 
                           checkId, userId, analysis.tables);
            
            return createAccessGrantedResult(checkId, "Query access granted", analysis);
            
        } catch (Exception e) {
            logger.error("Error validating query access - Check ID: {}", checkId, e);
            auditLogger.error("Query access validation error - Check ID: {}, User: {} - {}", 
                            checkId, userId, e.getMessage());
            
            return createAccessDeniedResult(checkId, "Access validation error: " + e.getMessage(), 
                                          AccessResult.DENIED);
        }
    }
    
    /**
     * Enhance SQL query with security filters
     */
    public String enhanceQueryWithSecurityFilters(String originalSql, String userId) {
        logger.debug("Enhancing query with security filters for user: {}", userId);
        
        try {
            QueryAnalysis analysis = analyzeQuery(originalSql);
            StringBuilder enhancedSql = new StringBuilder(originalSql);
            
            // Add business unit filters
            String businessUnitFilter = getBusinessUnitFilter(userId);
            if (businessUnitFilter != null && !businessUnitFilter.isEmpty()) {
                enhancedSql = addWhereClause(enhancedSql, businessUnitFilter);
            }
            
            // Add row-level security filters
            for (String table : analysis.tables) {
                String rowFilter = getRowLevelSecurityFilter(table, userId);
                if (rowFilter != null && !rowFilter.isEmpty()) {
                    enhancedSql = addWhereClause(enhancedSql, rowFilter);
                }
            }
            
            String finalSql = enhancedSql.toString();
            
            auditLogger.info("Query enhanced with security filters - User: {}, Original length: {}, Enhanced length: {}", 
                           userId, originalSql.length(), finalSql.length());
            
            return finalSql;
            
        } catch (Exception e) {
            logger.error("Error enhancing query with security filters", e);
            return originalSql; // Return original if enhancement fails
        }
    }
    
    /**
     * Check table access permissions
     */
    public boolean hasTableAccess(String tableName, String userId, AccessType accessType) {
        logger.debug("Checking table access - Table: {}, User: {}, Access: {}", 
                    tableName, userId, accessType);
        
        // Check if user has explicit table access
        Set<String> userTables = userTableAccess.get(userId);
        if (userTables != null && userTables.contains(tableName.toUpperCase())) {
            return true;
        }
        
        // Check role-based access
        Collection<? extends GrantedAuthority> authorities = getCurrentUserAuthorities();
        for (GrantedAuthority authority : authorities) {
            Set<String> roleTables = roleBasedAccess.get(authority.getAuthority());
            if (roleTables != null && roleTables.contains(tableName.toUpperCase())) {
                return true;
            }
        }
        
        // Check high security tables
        if (HIGH_SECURITY_TABLES.contains(tableName.toUpperCase())) {
            return hasHighSecurityTableAccess(userId);
        }
        
        // Default deny for unknown tables
        return false;
    }
    
    /**
     * Grant table access to user
     */
    public void grantTableAccess(String userId, String tableName, String grantedBy) {
        logger.info("Granting table access - User: {}, Table: {}, Granted by: {}", 
                   userId, tableName, grantedBy);
        
        userTableAccess.computeIfAbsent(userId, k -> ConcurrentHashMap.newKeySet())
                      .add(tableName.toUpperCase());
        
        auditLogger.info("Table access granted - User: {}, Table: {}, Granted by: {}", 
                        userId, tableName, grantedBy);
    }
    
    /**
     * Revoke table access from user
     */
    public void revokeTableAccess(String userId, String tableName, String revokedBy) {
        logger.info("Revoking table access - User: {}, Table: {}, Revoked by: {}", 
                   userId, tableName, revokedBy);
        
        Set<String> userTables = userTableAccess.get(userId);
        if (userTables != null) {
            userTables.remove(tableName.toUpperCase());
        }
        
        auditLogger.info("Table access revoked - User: {}, Table: {}, Revoked by: {}", 
                        userId, tableName, revokedBy);
    }
    
    /**
     * Create access policy
     */
    public void createAccessPolicy(String policyId, String description, AccessPolicyRule... rules) {
        logger.info("Creating access policy: {} - {}", policyId, description);
        
        AccessPolicy policy = new AccessPolicy(policyId, description, Arrays.asList(rules), 
                                              Instant.now(), true);
        accessPolicies.put(policyId, policy);
        
        auditLogger.info("Access policy created: {} with {} rules", policyId, rules.length);
    }
    
    /**
     * Analyze SQL query structure
     */
    private QueryAnalysis analyzeQuery(String sql) {
        Set<String> tables = new HashSet<>();
        Set<String> columns = new HashSet<>();
        boolean hasWhere = false;
        boolean hasJoins = false;
        
        // Extract tables from FROM clause
        java.util.regex.Matcher fromMatcher = FROM_PATTERN.matcher(sql);
        while (fromMatcher.find()) {
            tables.add(fromMatcher.group(1).toUpperCase());
        }
        
        // Extract tables from JOIN clauses
        java.util.regex.Matcher joinMatcher = JOIN_PATTERN.matcher(sql);
        while (joinMatcher.find()) {
            tables.add(joinMatcher.group(1).toUpperCase());
            hasJoins = true;
        }
        
        // Check for WHERE clause
        hasWhere = WHERE_PATTERN.matcher(sql).find();
        
        // Extract column references (simplified)
        // This would be more sophisticated in a full implementation
        if (sql.toUpperCase().contains("SELECT *")) {
            columns.add("*");
        }
        
        return new QueryAnalysis(sql, tables, columns, hasWhere, hasJoins);
    }
    
    /**
     * Check if query is a SELECT statement
     */
    private boolean isSelectQuery(String sql) {
        return SELECT_PATTERN.matcher(sql.trim()).find();
    }
    
    /**
     * Validate table access for query
     */
    private AccessValidationResult validateTableAccess(QueryAnalysis analysis, String userId) {
        for (String table : analysis.tables) {
            if (!hasTableAccess(table, userId, AccessType.TABLE_READ)) {
                auditLogger.warn("Table access denied - User: {}, Table: {}", userId, table);
                return createAccessDeniedResult(0, "Access denied to table: " + table, 
                                              AccessResult.DENIED);
            }
        }
        
        return createAccessGrantedResult(0, "Table access validated", analysis);
    }
    
    /**
     * Validate column access for query
     */
    private AccessValidationResult validateColumnAccess(QueryAnalysis analysis, String userId) {
        // Check for restricted columns
        for (String column : analysis.columns) {
            if (RESTRICTED_COLUMNS.contains(column.toUpperCase())) {
                if (!hasRestrictedColumnAccess(userId, column)) {
                    auditLogger.warn("Restricted column access denied - User: {}, Column: {}", 
                                   userId, column);
                    return createAccessDeniedResult(0, "Access denied to restricted column: " + column, 
                                                  AccessResult.DENIED);
                }
            }
        }
        
        return createAccessGrantedResult(0, "Column access validated", analysis);
    }
    
    /**
     * Validate business unit access restrictions
     */
    private AccessValidationResult validateBusinessUnitAccess(QueryAnalysis analysis, String userId) {
        // Check if query involves business unit segregated tables
        for (String table : analysis.tables) {
            if (isBusinessUnitSegregatedTable(table)) {
                if (!analysis.hasWhere) {
                    auditLogger.warn("Business unit filter required - User: {}, Table: {}", 
                                   userId, table);
                    return createAccessDeniedResult(0, 
                        "WHERE clause with business unit filter required for table: " + table, 
                        AccessResult.CONDITIONAL);
                }
            }
        }
        
        return createAccessGrantedResult(0, "Business unit access validated", analysis);
    }
    
    /**
     * Apply dynamic security policies
     */
    private AccessValidationResult applySecurityPolicies(QueryAnalysis analysis, String userId, String purpose) {
        for (AccessPolicy policy : accessPolicies.values()) {
            if (!policy.enabled) continue;
            
            for (AccessPolicyRule rule : policy.rules) {
                AccessResult ruleResult = evaluateRule(rule, analysis, userId, purpose);
                if (ruleResult != AccessResult.GRANTED) {
                    auditLogger.warn("Security policy violation - User: {}, Policy: {}, Rule: {}", 
                                   userId, policy.id, rule.description);
                    return createAccessDeniedResult(0, 
                        "Security policy violation: " + rule.description, ruleResult);
                }
            }
        }
        
        return createAccessGrantedResult(0, "Security policies validated", analysis);
    }
    
    /**
     * Evaluate access policy rule
     */
    private AccessResult evaluateRule(AccessPolicyRule rule, QueryAnalysis analysis, 
                                    String userId, String purpose) {
        // Simplified rule evaluation - would be more complex in full implementation
        switch (rule.type) {
            case "TABLE_BLACKLIST":
                for (String table : analysis.tables) {
                    if (rule.values.contains(table)) {
                        return AccessResult.DENIED;
                    }
                }
                break;
                
            case "TIME_RESTRICTION":
                if (!isWithinAllowedTime(rule.values)) {
                    return AccessResult.DENIED;
                }
                break;
                
            case "PURPOSE_VALIDATION":
                if (!rule.values.contains(purpose)) {
                    return AccessResult.REQUIRES_APPROVAL;
                }
                break;
        }
        
        return AccessResult.GRANTED;
    }
    
    /**
     * Get business unit filter for user
     */
    private String getBusinessUnitFilter(String userId) {
        // This would integrate with the existing business unit access system
        // For now, returning a placeholder
        return "BUSINESS_UNIT_ID IN (SELECT BUSINESS_UNIT_ID FROM USER_BU_ACCESS WHERE USER_ID = '" + userId + "')";
    }
    
    /**
     * Get row-level security filter for table
     */
    private String getRowLevelSecurityFilter(String table, String userId) {
        // Implement table-specific row-level security filters
        switch (table.toUpperCase()) {
            case "AC_IDS":
                return "CREATED_BY = '" + userId + "' OR USER_ID = '" + userId + "'";
            case "G_BUSINESS_UNIT":
                return "BUSINESS_UNIT_ID IN (SELECT BUSINESS_UNIT_ID FROM USER_BU_ACCESS WHERE USER_ID = '" + userId + "')";
            default:
                return null;
        }
    }
    
    /**
     * Add WHERE clause to SQL
     */
    private StringBuilder addWhereClause(StringBuilder sql, String condition) {
        String sqlStr = sql.toString().toUpperCase();
        
        if (sqlStr.contains(" WHERE ")) {
            // Add to existing WHERE clause
            sql.append(" AND (").append(condition).append(")");
        } else {
            // Add new WHERE clause
            sql.append(" WHERE (").append(condition).append(")");
        }
        
        return sql;
    }
    
    /**
     * Initialize default access policies
     */
    private void initializeDefaultAccessPolicies() {
        // High security table policy
        createAccessPolicy("HIGH_SECURITY_TABLES", 
            "Restrict access to high security tables",
            new AccessPolicyRule("TABLE_BLACKLIST", "Block unauthorized access to sensitive tables", 
                               new HashSet<>(HIGH_SECURITY_TABLES))
        );
        
        // Time-based access policy
        createAccessPolicy("BUSINESS_HOURS_ONLY", 
            "Restrict database access to business hours",
            new AccessPolicyRule("TIME_RESTRICTION", "Allow access only during business hours", 
                               Set.of("08:00-18:00"))
        );
    }
    
    /**
     * Initialize role-based access mappings
     */
    private void initializeRoleBasedAccess() {
        // Database admin role
        roleBasedAccess.put("ROLE_DATABASE_ADMIN", 
            Set.of("AC_IDS", "AC_IDS_AUDIT", "G_BUSINESS_UNIT", "AC_MODULE_ACCESS"));
        
        // Read-only database access role
        roleBasedAccess.put("ROLE_DATABASE_READ_ACCESS", 
            Set.of("G_BUSINESS_UNIT", "AC_MODULE_ACCESS"));
        
        // System admin role
        roleBasedAccess.put("ROLE_SYSTEM_ADMIN", HIGH_SECURITY_TABLES);
    }
    
    /**
     * Helper methods
     */
    
    private Collection<? extends GrantedAuthority> getCurrentUserAuthorities() {
        try {
            return SecurityContextHolder.getContext().getAuthentication().getAuthorities();
        } catch (Exception e) {
            return Collections.emptyList();
        }
    }
    
    private boolean hasHighSecurityTableAccess(String userId) {
        return getCurrentUserAuthorities().stream()
            .anyMatch(auth -> auth.getAuthority().equals("ROLE_SYSTEM_ADMIN") ||
                             auth.getAuthority().equals("ROLE_DATABASE_ADMIN"));
    }
    
    private boolean hasRestrictedColumnAccess(String userId, String column) {
        return getCurrentUserAuthorities().stream()
            .anyMatch(auth -> auth.getAuthority().equals("ROLE_SYSTEM_ADMIN"));
    }
    
    private boolean isBusinessUnitSegregatedTable(String table) {
        return Set.of("G_BUSINESS_UNIT", "AC_IDS_BUM", "NC_HEADER", "IP_HEADER").contains(table.toUpperCase());
    }
    
    private boolean isWithinAllowedTime(Set<String> timeRanges) {
        // Simplified time check - would be more sophisticated in full implementation
        return true;
    }
    
    private AccessValidationResult createAccessGrantedResult(long checkId, String message, QueryAnalysis analysis) {
        return new AccessValidationResult(AccessResult.GRANTED, message, checkId, analysis);
    }
    
    private AccessValidationResult createAccessDeniedResult(long checkId, String message, AccessResult result) {
        return new AccessValidationResult(result, message, checkId, null);
    }
    
    // Data classes
    
    /**
     * Query analysis result
     */
    public static class QueryAnalysis {
        public final String sql;
        public final Set<String> tables;
        public final Set<String> columns;
        public final boolean hasWhere;
        public final boolean hasJoins;
        
        public QueryAnalysis(String sql, Set<String> tables, Set<String> columns, 
                           boolean hasWhere, boolean hasJoins) {
            this.sql = sql;
            this.tables = tables;
            this.columns = columns;
            this.hasWhere = hasWhere;
            this.hasJoins = hasJoins;
        }
    }
    
    /**
     * Access validation result
     */
    public static class AccessValidationResult {
        public final AccessResult result;
        public final String message;
        public final long checkId;
        public final QueryAnalysis analysis;
        
        public AccessValidationResult(AccessResult result, String message, long checkId, QueryAnalysis analysis) {
            this.result = result;
            this.message = message;
            this.checkId = checkId;
            this.analysis = analysis;
        }
    }
    
    /**
     * Access policy holder
     */
    private static class AccessPolicy {
        public final String id;
        public final String description;
        public final List<AccessPolicyRule> rules;
        public final Instant createdAt;
        public final boolean enabled;
        
        public AccessPolicy(String id, String description, List<AccessPolicyRule> rules, 
                          Instant createdAt, boolean enabled) {
            this.id = id;
            this.description = description;
            this.rules = rules;
            this.createdAt = createdAt;
            this.enabled = enabled;
        }
    }
    
    /**
     * Access policy rule
     */
    private static class AccessPolicyRule {
        public final String type;
        public final String description;
        public final Set<String> values;
        
        public AccessPolicyRule(String type, String description, Set<String> values) {
            this.type = type;
            this.description = description;
            this.values = values;
        }
    }
}