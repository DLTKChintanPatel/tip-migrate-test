package com.tiptech.tipqadatamodel.conflictresolution;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * Field-level conflict detection system for NC data
 * 
 * Detects conflicts at the field level by comparing multiple versions of NC data
 * and identifying where different users have made conflicting changes to the same fields.
 * 
 * Supports various conflict types:
 * - MODIFY_MODIFY: Both users modified the same field differently
 * - ADD_ADD: Both users added the same field with different values
 * - DELETE_DELETE: Both users deleted the same field
 * - ADD_DELETE: One user added, another deleted the same field
 * 
 * The detector uses smart comparison logic that accounts for data types,
 * null values, and semantic equivalence.
 */
public class ConflictDetector {
    
    private static final Logger logger = LogManager.getLogger(ConflictDetector.class);
    
    private final Set<String> ignoreFields;
    private final Map<String, FieldComparator> customComparators;
    
    public ConflictDetector() {
        this.ignoreFields = initializeIgnoreFields();
        this.customComparators = initializeCustomComparators();
    }
    
    /**
     * Detects conflicts in the given context
     * @param context The conflict context containing base and conflicting versions
     * @return ConflictDetectionResult containing all detected conflicts
     */
    public ConflictDetectionResult detectConflicts(ConflictContext context) {
        logger.debug("Detecting conflicts for NC: {} with {} versions", 
                    context.getNcId(), context.getConflictingVersions().size());
        
        Map<String, FieldConflict> conflicts = new HashMap<>();
        Set<String> modifiedFields = new HashSet<>();
        
        // Get all field names across all versions
        Set<String> allFields = getAllFields(context);
        
        for (String fieldName : allFields) {
            if (shouldIgnoreField(fieldName)) {
                continue;
            }
            
            FieldConflictAnalysis analysis = analyzeFieldConflicts(fieldName, context);
            
            if (analysis.hasConflict()) {
                FieldConflict conflict = createFieldConflict(fieldName, analysis, context);
                conflicts.put(fieldName, conflict);
                logger.debug("Detected conflict in field '{}': {}", fieldName, conflict.getConflictType());
            }
            
            if (analysis.wasModified()) {
                modifiedFields.add(fieldName);
            }
        }
        
        ConflictDetectionResult result = new ConflictDetectionResult(
            context.getNcId(),
            conflicts,
            modifiedFields,
            LocalDateTime.now()
        );
        
        logger.info("Conflict detection completed for NC: {} - Found {} conflicts in {} modified fields", 
                   context.getNcId(), conflicts.size(), modifiedFields.size());
        
        return result;
    }
    
    /**
     * Gets all field names across base and conflicting versions
     */
    private Set<String> getAllFields(ConflictContext context) {
        Set<String> allFields = new HashSet<>();
        
        if (context.getBaseVersion() != null) {
            allFields.addAll(context.getBaseVersion().keySet());
        }
        
        for (Map<String, Object> version : context.getConflictingVersions()) {
            allFields.addAll(version.keySet());
        }
        
        return allFields;
    }
    
    /**
     * Analyzes conflicts for a specific field across all versions
     */
    private FieldConflictAnalysis analyzeFieldConflicts(String fieldName, ConflictContext context) {
        Object baseValue = context.getBaseVersion().get(fieldName);
        List<VersionedValue> versionedValues = new ArrayList<>();
        
        // Collect values from all conflicting versions
        for (int i = 0; i < context.getConflictingVersions().size(); i++) {
            Map<String, Object> version = context.getConflictingVersions().get(i);
            Object value = version.get(fieldName);
            String userId = context.getUserIds().size() > i ? context.getUserIds().get(i) : "unknown";
            LocalDateTime timestamp = context.getTimestamps().size() > i ? 
                context.getTimestamps().get(i) : LocalDateTime.now();
            
            versionedValues.add(new VersionedValue(value, userId, timestamp));
        }
        
        return analyzeVersionedValues(fieldName, baseValue, versionedValues);
    }
    
    /**
     * Analyzes versioned values to determine conflict status
     */
    private FieldConflictAnalysis analyzeVersionedValues(String fieldName, Object baseValue, 
                                                        List<VersionedValue> versionedValues) {
        List<VersionedValue> changedValues = versionedValues.stream()
            .filter(vv -> !valuesEqual(baseValue, vv.getValue(), fieldName))
            .collect(Collectors.toList());
        
        if (changedValues.isEmpty()) {
            // No changes to this field
            return new FieldConflictAnalysis(false, false, Collections.emptyList());
        }
        
        if (changedValues.size() == 1) {
            // Only one user changed this field - no conflict
            return new FieldConflictAnalysis(false, true, changedValues);
        }
        
        // Multiple users changed the field - check if they all changed to the same value
        Set<Object> uniqueValues = changedValues.stream()
            .map(VersionedValue::getValue)
            .filter(v -> !valuesEqual(v, baseValue, fieldName))
            .collect(Collectors.toSet());
        
        if (uniqueValues.size() <= 1) {
            // All users changed to the same value - no conflict
            return new FieldConflictAnalysis(false, true, changedValues);
        }
        
        // Multiple different changes - conflict exists
        return new FieldConflictAnalysis(true, true, changedValues);
    }
    
    /**
     * Compares two values for equality, using custom comparators if available
     */
    private boolean valuesEqual(Object value1, Object value2, String fieldName) {
        FieldComparator comparator = customComparators.get(fieldName);
        if (comparator != null) {
            return comparator.areEqual(value1, value2);
        }
        
        return Objects.equals(value1, value2);
    }
    
    /**
     * Creates a FieldConflict object from analysis results
     */
    private FieldConflict createFieldConflict(String fieldName, FieldConflictAnalysis analysis, 
                                            ConflictContext context) {
        Object baseValue = context.getBaseVersion().get(fieldName);
        List<Object> conflictingValues = analysis.getChangedValues().stream()
            .map(VersionedValue::getValue)
            .collect(Collectors.toList());
        
        FieldType fieldType = determineFieldType(baseValue, conflictingValues);
        ConflictType conflictType = determineConflictType(baseValue, conflictingValues);
        
        Map<String, Object> metadata = createConflictMetadata(analysis, context);
        
        return new FieldConflict(
            fieldName,
            fieldType,
            conflictType,
            baseValue,
            conflictingValues,
            LocalDateTime.now(),
            metadata
        );
    }
    
    /**
     * Determines the field type based on values
     */
    private FieldType determineFieldType(Object baseValue, List<Object> conflictingValues) {
        List<Object> allValues = new ArrayList<>(conflictingValues);
        if (baseValue != null) {
            allValues.add(baseValue);
        }
        
        for (Object value : allValues) {
            if (value != null) {
                if (value instanceof String) return FieldType.STRING;
                if (value instanceof Integer || value instanceof Long) return FieldType.INTEGER;
                if (value instanceof Double || value instanceof Float) return FieldType.DECIMAL;
                if (value instanceof Boolean) return FieldType.BOOLEAN;
                if (value instanceof Date || value instanceof LocalDateTime) return FieldType.DATE;
            }
        }
        
        return FieldType.STRING; // Default
    }
    
    /**
     * Determines the conflict type
     */
    private ConflictType determineConflictType(Object baseValue, List<Object> conflictingValues) {
        boolean baseExists = baseValue != null;
        long existingValues = conflictingValues.stream().mapToLong(v -> v != null ? 1 : 0).sum();
        long nullValues = conflictingValues.size() - existingValues;
        
        if (!baseExists && existingValues > 0 && nullValues > 0) {
            return ConflictType.ADD_DELETE;
        }
        
        if (!baseExists && existingValues > 1) {
            return ConflictType.ADD_ADD;
        }
        
        if (baseExists && nullValues > 0 && existingValues > 0) {
            return ConflictType.ADD_DELETE;
        }
        
        if (baseExists && nullValues > 1) {
            return ConflictType.DELETE_DELETE;
        }
        
        return ConflictType.MODIFY_MODIFY;
    }
    
    /**
     * Creates metadata for the conflict
     */
    private Map<String, Object> createConflictMetadata(FieldConflictAnalysis analysis, ConflictContext context) {
        Map<String, Object> metadata = new HashMap<>();
        
        // Add user information
        List<String> conflictingUsers = analysis.getChangedValues().stream()
            .map(VersionedValue::getUserId)
            .distinct()
            .collect(Collectors.toList());
        metadata.put("conflictingUsers", conflictingUsers);
        
        // Add timestamp information
        List<LocalDateTime> timestamps = analysis.getChangedValues().stream()
            .map(VersionedValue::getTimestamp)
            .collect(Collectors.toList());
        metadata.put("changeTimestamps", timestamps);
        
        // Add severity based on field importance
        ConflictSeverity severity = determineConflictSeverity(analysis.getFieldName(), context);
        metadata.put("severity", severity);
        
        return metadata;
    }
    
    /**
     * Determines conflict severity based on field importance
     */
    private ConflictSeverity determineConflictSeverity(String fieldName, ConflictContext context) {
        // Critical system fields
        if (fieldName.matches("(?i).*(ncsn|ncnumber|nc_status|nc_type).*")) {
            return ConflictSeverity.CRITICAL;
        }
        
        // Important business fields
        if (fieldName.matches("(?i).*(nc_pn|nc_summary|nc_qty_nc|nc_priority).*")) {
            return ConflictSeverity.HIGH;
        }
        
        // Audit and tracking fields
        if (fieldName.matches("(?i).*(who_modified|date_modified|date_created).*")) {
            return ConflictSeverity.MEDIUM;
        }
        
        // Other fields
        return ConflictSeverity.LOW;
    }
    
    /**
     * Checks if a field should be ignored during conflict detection
     */
    private boolean shouldIgnoreField(String fieldName) {
        return ignoreFields.contains(fieldName.toLowerCase());
    }
    
    /**
     * Initializes fields that should be ignored during conflict detection
     */
    private Set<String> initializeIgnoreFields() {
        return Set.of(
            "date_modified", // Always updated by system
            "who_modified",  // Always updated by system
            "revision",      // System-managed revision
            "last_updated",  // System timestamp
            "session_id"     // Temporary session data
        );
    }
    
    /**
     * Initializes custom field comparators
     */
    private Map<String, FieldComparator> initializeCustomComparators() {
        Map<String, FieldComparator> comparators = new HashMap<>();
        
        // String fields with case-insensitive comparison
        comparators.put("NC_SUMMARY", new CaseInsensitiveStringComparator());
        comparators.put("NC_DESC", new CaseInsensitiveStringComparator());
        
        // Numeric fields with tolerance
        comparators.put("NC_PN_COST", new NumericToleranceComparator(0.01));
        
        // Date fields with second-level precision
        comparators.put("DATE_CREATED", new DateComparator(1000)); // 1 second tolerance
        
        return comparators;
    }
    
    // Inner classes
    
    private static class FieldConflictAnalysis {
        private final boolean hasConflict;
        private final boolean wasModified;
        private final List<VersionedValue> changedValues;
        private final String fieldName;
        
        public FieldConflictAnalysis(boolean hasConflict, boolean wasModified, List<VersionedValue> changedValues) {
            this.hasConflict = hasConflict;
            this.wasModified = wasModified;
            this.changedValues = changedValues;
            this.fieldName = "";
        }
        
        public boolean hasConflict() { return hasConflict; }
        public boolean wasModified() { return wasModified; }
        public List<VersionedValue> getChangedValues() { return changedValues; }
        public String getFieldName() { return fieldName; }
    }
    
    private static class VersionedValue {
        private final Object value;
        private final String userId;
        private final LocalDateTime timestamp;
        
        public VersionedValue(Object value, String userId, LocalDateTime timestamp) {
            this.value = value;
            this.userId = userId;
            this.timestamp = timestamp;
        }
        
        public Object getValue() { return value; }
        public String getUserId() { return userId; }
        public LocalDateTime getTimestamp() { return timestamp; }
    }
    
    // Field comparators
    
    private interface FieldComparator {
        boolean areEqual(Object value1, Object value2);
    }
    
    private static class CaseInsensitiveStringComparator implements FieldComparator {
        @Override
        public boolean areEqual(Object value1, Object value2) {
            if (value1 == null && value2 == null) return true;
            if (value1 == null || value2 == null) return false;
            
            String str1 = StringUtils.trimToEmpty(String.valueOf(value1));
            String str2 = StringUtils.trimToEmpty(String.valueOf(value2));
            
            return str1.equalsIgnoreCase(str2);
        }
    }
    
    private static class NumericToleranceComparator implements FieldComparator {
        private final double tolerance;
        
        public NumericToleranceComparator(double tolerance) {
            this.tolerance = tolerance;
        }
        
        @Override
        public boolean areEqual(Object value1, Object value2) {
            if (value1 == null && value2 == null) return true;
            if (value1 == null || value2 == null) return false;
            
            try {
                double num1 = Double.parseDouble(String.valueOf(value1));
                double num2 = Double.parseDouble(String.valueOf(value2));
                return Math.abs(num1 - num2) <= tolerance;
            } catch (NumberFormatException e) {
                return Objects.equals(value1, value2);
            }
        }
    }
    
    private static class DateComparator implements FieldComparator {
        private final long toleranceMillis;
        
        public DateComparator(long toleranceMillis) {
            this.toleranceMillis = toleranceMillis;
        }
        
        @Override
        public boolean areEqual(Object value1, Object value2) {
            if (value1 == null && value2 == null) return true;
            if (value1 == null || value2 == null) return false;
            
            try {
                long time1 = getTimeMillis(value1);
                long time2 = getTimeMillis(value2);
                return Math.abs(time1 - time2) <= toleranceMillis;
            } catch (Exception e) {
                return Objects.equals(value1, value2);
            }
        }
        
        private long getTimeMillis(Object value) {
            if (value instanceof Date) {
                return ((Date) value).getTime();
            }
            if (value instanceof LocalDateTime) {
                return java.sql.Timestamp.valueOf((LocalDateTime) value).getTime();
            }
            throw new IllegalArgumentException("Unsupported date type: " + value.getClass());
        }
    }
}