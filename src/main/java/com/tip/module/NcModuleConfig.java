package com.tip.module;

import org.springframework.stereotype.Component;

import java.util.*;

/**
 * Module configuration for Nonconformance (NC) module
 * Provides field definitions, validation rules, and security measures
 */
@Component
public class NcModuleConfig extends AbstractModuleConfig {

    private static final String MODULE_TYPE = "NC";
    private static final String MODULE_NAME = "Nonconformance";

    // NC Status values
    private static final Set<String> NC_STATUS_VALUES = Set.of("NEW", "WCL", "CLS", "INP", "APR", "REJ");
    
    // Priority values
    private static final Set<String> PRIORITY_VALUES = Set.of("HIGH", "MEDIUM", "LOW");
    
    // Physical accountability status values
    private static final Set<String> CHECKED_STATUS_VALUES = Set.of("IN", "OUT", "PENDING");

    public NcModuleConfig() {
        initializeConfiguration();
    }

    @Override
    protected void initializeConfiguration() {
        // Basic NC fields
        addField("ncNumber", "NC Number", "Human-readable NC number", "string", false, true, "text");
        setFieldOperators("ncNumber", STRING_OPERATORS);
        requireSecurityValidation("ncNumber");

        addField("ncStatus", "Status", "Status of the NC", "string", false, true, "select");
        setFieldOperators("ncStatus", Set.of("=", "!=", "IN", "NOT IN"));
        setFieldValues("ncStatus", NC_STATUS_VALUES);

        addField("ncType", "Type", "Type code for the NC", "string", false, true, "text");
        setFieldOperators("ncType", STRING_OPERATORS);
        requireSecurityValidation("ncType");

        addField("nc_pn", "Part Number", "Part number associated with the NC", "string", false, true, "text");
        setFieldOperators("nc_pn", STRING_OPERATORS);
        requireSecurityValidation("nc_pn");

        addField("ncSummary", "Summary", "Description of the NC", "string", false, true, "textarea");
        setFieldOperators("ncSummary", Set.of("LIKE", "NOT LIKE"));
        requireSecurityValidation("ncSummary");

        // Date fields
        addField("nc_date_creat", "Date Created", "Date when NC was created", "date", false, true, "datepicker");
        setFieldOperators("nc_date_creat", DATE_OPERATORS);

        addField("nc_date_cls", "Date Closed", "Date when NC was closed", "date", false, true, "datepicker");
        setFieldOperators("nc_date_cls", DATE_OPERATORS);

        addField("dueDate", "Due Date", "Due date for the NC", "date", false, true, "datepicker");
        setFieldOperators("dueDate", DATE_OPERATORS);

        addField("nextEscDate", "Next Escalation Date", "Date for next escalation", "date", false, true, "datepicker");
        setFieldOperators("nextEscDate", DATE_OPERATORS);

        // People fields
        addField("ncWhoResp", "Assigned To", "Person responsible for the NC", "string", false, true, "text");
        setFieldOperators("ncWhoResp", STRING_OPERATORS);
        requireSecurityValidation("ncWhoResp");

        addField("ncInspector", "Author/Inspector", "Person who created the NC", "string", false, true, "text");
        setFieldOperators("ncInspector", STRING_OPERATORS);
        requireSecurityValidation("ncInspector");

        addField("releasedBy", "Released By", "Person who released the NC", "string", false, true, "text");
        setFieldOperators("releasedBy", STRING_OPERATORS);
        requireSecurityValidation("releasedBy");

        addField("checkedInBy", "Checked In By", "Person who checked in the NC", "string", false, true, "text");
        setFieldOperators("checkedInBy", STRING_OPERATORS);
        requireSecurityValidation("checkedInBy");

        addField("checkedOutBy", "Checked Out By", "Person who checked out the NC", "string", false, true, "text");
        setFieldOperators("checkedOutBy", STRING_OPERATORS);
        requireSecurityValidation("checkedOutBy");

        // Priority and classification
        addField("ncPriority", "Priority", "Priority rating", "string", false, true, "select");
        setFieldOperators("ncPriority", Set.of("=", "!=", "IN", "NOT IN"));
        setFieldValues("ncPriority", PRIORITY_VALUES);

        addField("ncSupplier", "Supplier", "Supplier associated with the NC", "string", false, true, "text");
        setFieldOperators("ncSupplier", STRING_OPERATORS);
        requireSecurityValidation("ncSupplier");

        addField("ncBuyer", "Buyer", "Buyer associated with the NC", "string", false, true, "text");
        setFieldOperators("ncBuyer", STRING_OPERATORS);
        requireSecurityValidation("ncBuyer");

        // Location and work order fields
        addField("siteCode", "Site Code", "Site code for the NC", "string", false, true, "text");
        setFieldOperators("siteCode", STRING_OPERATORS);
        requireSecurityValidation("siteCode");

        addField("workOrder", "Work Order", "Work order associated with the NC", "string", false, true, "text");
        setFieldOperators("workOrder", STRING_OPERATORS);
        requireSecurityValidation("workOrder");

        addField("operationCode", "Operation Code", "Operation code associated with the NC", "string", false, true, "text");
        setFieldOperators("operationCode", STRING_OPERATORS);
        requireSecurityValidation("operationCode");

        addField("workCenter", "Work Center", "Work center where the NC occurred", "string", false, true, "text");
        setFieldOperators("workCenter", STRING_OPERATORS);
        requireSecurityValidation("workCenter");

        // Quantity fields
        addField("ncQtyNc", "Quantity NC", "Quantity of nonconforming parts", "integer", false, true, "number");
        setFieldOperators("ncQtyNc", COMPARISON_OPERATORS);

        addField("ncLotQty", "Lot Quantity", "Lot quantity", "integer", false, true, "number");
        setFieldOperators("ncLotQty", COMPARISON_OPERATORS);

        // Physical accountability
        addField("checkedStatus", "Checked Status", "Physical accountability status", "string", false, true, "select");
        setFieldOperators("checkedStatus", Set.of("=", "!="));
        setFieldValues("checkedStatus", CHECKED_STATUS_VALUES);

        addField("physicalAccountability", "Physical Accountability", "Physical accountability flag", "boolean", false, true, "checkbox");
        setFieldOperators("physicalAccountability", Set.of("=", "!="));

        // Search options
        addField("showLine", "Show Line Detail", "Boolean to show line details", "boolean", false, false, "checkbox");
        addField("showTrace", "Show Traceability", "Boolean to show traceability", "boolean", false, false, "checkbox");
        addField("limitToLevelOne", "Limit to Level One", "Boolean to limit to level one", "boolean", false, false, "checkbox");
    }

    @Override
    public String getModuleType() {
        return MODULE_TYPE;
    }

    @Override
    public String getModuleName() {
        return MODULE_NAME;
    }

    @Override
    public String getDefaultPrompt() {
        return """
            You are an AI assistant that translates natural language queries about nonconformance (NC) records into structured query parameters for the TIP system.

            ### Available Query Fields:
            - NC Number (ncNumber): Human-readable NC number
            - Status (ncStatus): Status of the NC (NEW, WCL, CLS, INP, APR, REJ)
            - Type (ncType): Type code for the NC
            - Part Number (nc_pn): Part number associated with the NC
            - Summary (ncSummary): Description of the NC
            - Date Created (nc_date_creat): Date when NC was created
            - Date Closed (nc_date_cls): Date when NC was closed
            - Assigned To (ncWhoResp): Person responsible for the NC
            - Author/Inspector (ncInspector): Person who created the NC
            - Priority (ncPriority): Priority rating (HIGH, MEDIUM, LOW)
            - Supplier (ncSupplier): Supplier associated with the NC
            - Site Code (siteCode): Site code for the NC
            - Work Order (workOrder): Work order associated with the NC
            - Operation Code (operationCode): Operation code associated with the NC
            - Work Center (workCenter): Work center where the NC occurred
            - Quantity NC (ncQtyNc): Quantity of nonconforming parts
            - Lot Quantity (ncLotQty): Lot quantity
            - Buyer (ncBuyer): Buyer associated with the NC
            - Due Date (dueDate): Due date for the NC
            - Next Escalation Date (nextEscDate): Date for next escalation
            - Checked Status (checkedStatus): Physical accountability status
            - Physical Accountability (physicalAccountability): Physical accountability flag
            - Released By (releasedBy): Person who released the NC
            - Checked In By (checkedInBy): Person who checked in the NC
            - Checked Out By (checkedOutBy): Person who checked out the NC

            ### Search Options:
            - Show Line Detail (showLine): Boolean to show line details
            - Show Traceability (showTrace): Boolean to show traceability
            - Limit to Level One (limitToLevelOne): Boolean to limit to level one

            ### Your Task:
            1. Analyze the user's natural language query about NC records
            2. Extract search criteria from the query
            3. Return a JSON object with the appropriate query parameters
            4. Include any relevant search options (showLine, showTrace, limitToLevelOne)

            ### Response Format:
            Return ONLY a JSON object containing the query parameters, without any explanation.

            Current user ID: {{userId}}
            Current business unit: {{businessUnit}}
            """;
    }

    @Override
    public List<String> getExampleQueries() {
        return List.of(
            "Show me all high priority NCs created last week",
            "Find NCs assigned to jsmith with status NEW",
            "What NCs are there for part number A12345?",
            "Show open NCs with due date in the next 3 days",
            "Find all NCs with traceability information",
            "Show NCs created by inspector jones in the last month",
            "Find closed NCs for supplier ABC Corp",
            "What are the pending NCs for work order WO-12345?",
            "Show NCs with quantity greater than 100",
            "Find NCs that need physical accountability check"
        );
    }

    @Override
    public int getMaxResultLimit() {
        return 1000;
    }

    @Override
    public int getDefaultResultLimit() {
        return 50;
    }

    @Override
    public boolean isCachingEnabled() {
        return true;
    }

    @Override
    public int getCacheTtlHours() {
        return 24;
    }

    @Override
    protected Object transformFieldValue(String fieldName, Object value) {
        if (value == null) {
            return null;
        }

        String stringValue = value.toString();

        // Transform date-related values
        if (fieldName.contains("date") || fieldName.equals("dueDate") || fieldName.equals("nextEscDate")) {
            return transformDateValue(stringValue);
        }

        // Transform status values to uppercase
        if (fieldName.equals("ncStatus") || fieldName.equals("ncPriority") || fieldName.equals("checkedStatus")) {
            return stringValue.toUpperCase();
        }

        // Transform boolean values
        if (fieldName.equals("physicalAccountability") || fieldName.equals("showLine") || 
            fieldName.equals("showTrace") || fieldName.equals("limitToLevelOne")) {
            return transformBooleanValue(stringValue);
        }

        // Trim and sanitize text fields
        if (getFieldMetadata().get(fieldName) != null && 
            "string".equals(getFieldMetadata().get(fieldName).getDataType())) {
            return stringValue.trim();
        }

        return value;
    }

    /**
     * Transform date value expressions
     */
    private Object transformDateValue(String value) {
        String upperValue = value.toUpperCase();
        
        // Handle relative date expressions
        if (upperValue.contains("TODAY")) {
            return Map.of("operator", ">=", "value", "TODAY");
        } else if (upperValue.contains("YESTERDAY")) {
            return Map.of("operator", ">=", "value", "YESTERDAY");
        } else if (upperValue.contains("LAST_WEEK")) {
            return Map.of("operator", ">=", "value", "LAST_WEEK");
        } else if (upperValue.contains("LAST_MONTH")) {
            return Map.of("operator", ">=", "value", "LAST_MONTH");
        } else if (upperValue.contains("NEXT") && upperValue.contains("DAY")) {
            // Extract number of days
            String[] parts = value.split("\\s+");
            for (int i = 0; i < parts.length - 1; i++) {
                if (isInteger(parts[i]) && parts[i + 1].toUpperCase().contains("DAY")) {
                    return Map.of("operator", "<=", "value", "TODAY+" + parts[i]);
                }
            }
        }

        return value;
    }

    /**
     * Transform boolean value expressions
     */
    private Object transformBooleanValue(String value) {
        if ("true".equalsIgnoreCase(value) || "yes".equalsIgnoreCase(value) || "1".equals(value)) {
            return true;
        } else if ("false".equalsIgnoreCase(value) || "no".equalsIgnoreCase(value) || "0".equals(value)) {
            return false;
        }
        return value;
    }

    @Override
    protected ValidationResult validateSingleValue(String fieldName, Object value) {
        ValidationResult baseResult = super.validateSingleValue(fieldName, value);
        
        if (!baseResult.isValid()) {
            return baseResult;
        }

        List<String> errors = new ArrayList<>(baseResult.getErrors());
        List<String> warnings = new ArrayList<>(baseResult.getWarnings());

        // Additional NC-specific validations
        String stringValue = value.toString();

        // Validate quantity fields are non-negative
        if ((fieldName.equals("ncQtyNc") || fieldName.equals("ncLotQty")) && isInteger(stringValue)) {
            int intValue = Integer.parseInt(stringValue);
            if (intValue < 0) {
                errors.add("Quantity fields must be non-negative: " + fieldName);
            }
        }

        // Validate NC number format (basic check)
        if (fieldName.equals("ncNumber") && !stringValue.trim().isEmpty()) {
            if (stringValue.length() < 3 || stringValue.length() > 50) {
                warnings.add("NC number should be between 3 and 50 characters");
            }
        }

        // Validate work order format
        if (fieldName.equals("workOrder") && !stringValue.trim().isEmpty()) {
            if (!stringValue.matches("^[A-Z0-9-]+$")) {
                warnings.add("Work order should contain only uppercase letters, numbers, and hyphens");
            }
        }

        // Security validation for SQL injection patterns
        if (requiresSecurityValidation(fieldName)) {
            if (containsSqlInjectionPatterns(stringValue)) {
                errors.add("Invalid characters detected in field: " + fieldName);
            }
        }

        return new ValidationResult(errors.isEmpty(), errors, warnings);
    }

    /**
     * Check for basic SQL injection patterns
     */
    private boolean containsSqlInjectionPatterns(String value) {
        if (value == null) return false;

        String lowerValue = value.toLowerCase();
        
        // Check for common SQL injection patterns
        String[] patterns = {
            "';", "--;", "/*", "*/", "xp_", "sp_", "exec", "execute",
            "drop", "delete", "insert", "update", "alter", "create",
            "union", "select", "from", "where", "having", "group by",
            "order by", "into", "values", "set", "declare", "cast",
            "convert", "char(", "ascii(", "substring(", "len(", "left(",
            "right(", "replace(", "stuff(", "reverse(", "waitfor"
        };

        for (String pattern : patterns) {
            if (lowerValue.contains(pattern)) {
                return true;
            }
        }

        // Check for excessive special characters
        long specialCharCount = value.chars()
            .filter(c -> !Character.isLetterOrDigit(c) && !Character.isWhitespace(c) && c != '-' && c != '_')
            .count();

        return specialCharCount > value.length() * 0.3; // More than 30% special characters
    }
}