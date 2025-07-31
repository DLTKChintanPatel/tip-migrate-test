package com.tiptech.tipqadatamodel.conflictresolution;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * Three-Way Merge Algorithm for NC data conflicts
 * 
 * Implements sophisticated merge strategies for different data types:
 * - String fields: Smart concatenation, latest wins, longest wins
 * - Numeric fields: Max/min selection, sum aggregation
 * - Date fields: Latest/earliest selection
 * - Boolean fields: Precedence-based resolution
 * - Collections: Union, intersection, custom merge
 * 
 * The algorithm considers base version, user changes, and other concurrent changes
 * to produce optimal merge results while preserving data integrity.
 */
public class ThreeWayMergeAlgorithm {
    
    private static final Logger logger = LogManager.getLogger(ThreeWayMergeAlgorithm.class);
    
    private final Map<String, FieldMergeStrategy> fieldStrategies;
    private final Set<String> criticalFields;
    
    public ThreeWayMergeAlgorithm() {
        this.fieldStrategies = initializeFieldStrategies();
        this.criticalFields = initializeCriticalFields();
    }
    
    /**
     * Performs non-conflicting merge when changes don't overlap
     */
    public Map<String, Object> performNonConflictingMerge(Map<String, Object> baseVersion,
                                                         List<Map<String, Object>> conflictingVersions) {
        logger.debug("Performing non-conflicting merge with {} versions", conflictingVersions.size());
        
        Map<String, Object> result = new HashMap<>(baseVersion);
        Set<String> modifiedFields = new HashSet<>();
        
        // Collect all changes from different versions
        for (Map<String, Object> version : conflictingVersions) {
            for (Map.Entry<String, Object> entry : version.entrySet()) {
                String fieldName = entry.getKey();
                Object newValue = entry.getValue();
                Object baseValue = baseVersion.get(fieldName);
                
                // Only merge if field was actually changed
                if (!Objects.equals(newValue, baseValue)) {
                    if (!modifiedFields.contains(fieldName)) {
                        // First change to this field - accept it
                        result.put(fieldName, newValue);
                        modifiedFields.add(fieldName);
                        logger.debug("Merged non-conflicting change to field '{}': {}", fieldName, newValue);
                    }
                    // If field was already modified by another version, this becomes a conflict
                    // which should be handled by the conflict detection phase
                }
            }
        }
        
        return result;
    }
    
    /**
     * Attempts automatic resolution of a field conflict using merge strategies
     */
    public Object attemptAutomaticResolution(FieldConflict conflict) {
        String fieldName = conflict.getFieldName();
        FieldMergeStrategy strategy = fieldStrategies.get(fieldName);
        
        if (strategy == null) {
            strategy = getDefaultStrategyForType(conflict.getFieldType());
        }
        
        if (strategy != null && strategy.isAutoResolvable(conflict)) {
            Object resolvedValue = strategy.resolve(conflict);
            logger.debug("Auto-resolved field '{}' using strategy '{}': {}", 
                        fieldName, strategy.getName(), resolvedValue);
            return resolvedValue;
        }
        
        return null; // Cannot auto-resolve
    }
    
    /**
     * Performs complete three-way merge with conflict resolution
     */
    public MergeResult performThreeWayMerge(Map<String, Object> baseVersion,
                                          Map<String, Object> userVersion,
                                          Map<String, Object> otherVersion,
                                          ConflictResolutionStrategy strategy) {
        logger.debug("Performing three-way merge with strategy: {}", strategy);
        
        Map<String, Object> mergedData = new HashMap<>(baseVersion);
        List<FieldConflict> conflicts = new ArrayList<>();
        
        Set<String> allFields = new HashSet<>();
        allFields.addAll(baseVersion.keySet());
        allFields.addAll(userVersion.keySet());
        allFields.addAll(otherVersion.keySet());
        
        for (String fieldName : allFields) {
            Object baseValue = baseVersion.get(fieldName);
            Object userValue = userVersion.get(fieldName);
            Object otherValue = otherVersion.get(fieldName);
            
            MergeDecision decision = decideMergeAction(fieldName, baseValue, userValue, otherValue);
            
            switch (decision.getAction()) {
                case TAKE_USER:
                    mergedData.put(fieldName, userValue);
                    break;
                case TAKE_OTHER:
                    mergedData.put(fieldName, otherValue);
                    break;
                case TAKE_BASE:
                    mergedData.put(fieldName, baseValue);
                    break;
                case MERGE_VALUES:
                    Object mergedValue = mergeValues(fieldName, baseValue, userValue, otherValue);
                    mergedData.put(fieldName, mergedValue);
                    break;
                case CONFLICT:
                    conflicts.add(createFieldConflict(fieldName, baseValue, userValue, otherValue));
                    // Keep base value for now
                    mergedData.put(fieldName, baseValue);
                    break;
            }
        }
        
        return new MergeResult(mergedData, conflicts, strategy);
    }
    
    /**
     * Decides the merge action for a specific field
     */
    private MergeDecision decideMergeAction(String fieldName, Object baseValue, Object userValue, Object otherValue) {
        boolean userChanged = !Objects.equals(baseValue, userValue);
        boolean otherChanged = !Objects.equals(baseValue, otherValue);
        
        if (!userChanged && !otherChanged) {
            // No changes
            return new MergeDecision(MergeAction.TAKE_BASE, "No changes detected");
        }
        
        if (userChanged && !otherChanged) {
            // Only user changed
            return new MergeDecision(MergeAction.TAKE_USER, "Only user modified field");
        }
        
        if (!userChanged && otherChanged) {
            // Only other changed
            return new MergeDecision(MergeAction.TAKE_OTHER, "Only other user modified field");
        }
        
        // Both changed - check if they changed to the same value
        if (Objects.equals(userValue, otherValue)) {
            return new MergeDecision(MergeAction.TAKE_USER, "Both users changed to same value");
        }
        
        // Different changes - check if we can auto-merge
        FieldMergeStrategy strategy = fieldStrategies.get(fieldName);
        if (strategy != null && strategy.canAutoMerge(baseValue, userValue, otherValue)) {
            return new MergeDecision(MergeAction.MERGE_VALUES, "Auto-merge possible");
        }
        
        // Critical fields always require manual resolution
        if (criticalFields.contains(fieldName)) {
            return new MergeDecision(MergeAction.CONFLICT, "Critical field requires manual resolution");
        }
        
        // Check field-specific merge rules
        return checkFieldSpecificRules(fieldName, baseValue, userValue, otherValue);
    }
    
    /**
     * Checks field-specific merge rules for NC data
     */
    private MergeDecision checkFieldSpecificRules(String fieldName, Object baseValue, Object userValue, Object otherValue) {
        switch (fieldName.toLowerCase()) {
            case "nc_status":
                // Status changes follow workflow rules
                return resolveStatusConflict(baseValue, userValue, otherValue);
            case "nc_summary":
            case "nc_desc":
                // Description fields can be concatenated
                return new MergeDecision(MergeAction.MERGE_VALUES, "Text fields can be merged");
            case "nc_qty_nc":
            case "nc_qty_insp":
                // Quantity fields take maximum value
                return new MergeDecision(MergeAction.MERGE_VALUES, "Quantity fields use max value");
            case "date_modified":
            case "who_modified":
                // System fields take latest
                return new MergeDecision(MergeAction.TAKE_OTHER, "System fields use latest");
            case "nc_priority":
                // Priority takes highest
                return new MergeDecision(MergeAction.MERGE_VALUES, "Priority uses highest value");
            default:
                // Default to conflict for manual resolution
                return new MergeDecision(MergeAction.CONFLICT, "Manual resolution required");
        }
    }
    
    /**
     * Resolves NC status conflicts based on workflow rules
     */
    private MergeDecision resolveStatusConflict(Object baseValue, Object userValue, Object otherValue) {
        // Define status precedence: NEW < WD < WCA < WA < WCL < CLS
        Map<String, Integer> statusPrecedence = Map.of(
            "NEW", 1,
            "WD", 2,
            "WCA", 3,
            "WA", 4,
            "WCL", 5,
            "CLS", 6
        );
        
        String userStatus = String.valueOf(userValue);
        String otherStatus = String.valueOf(otherValue);
        
        Integer userPrecedence = statusPrecedence.get(userStatus);
        Integer otherPrecedence = statusPrecedence.get(otherStatus);
        
        if (userPrecedence != null && otherPrecedence != null) {
            if (userPrecedence > otherPrecedence) {
                return new MergeDecision(MergeAction.TAKE_USER, "User status has higher precedence");
            } else if (otherPrecedence > userPrecedence) {
                return new MergeDecision(MergeAction.TAKE_OTHER, "Other status has higher precedence");
            }
        }
        
        // If precedence is equal or unknown, require manual resolution
        return new MergeDecision(MergeAction.CONFLICT, "Status conflict requires manual resolution");
    }
    
    /**
     * Merges values using appropriate strategy
     */
    private Object mergeValues(String fieldName, Object baseValue, Object userValue, Object otherValue) {
        FieldMergeStrategy strategy = fieldStrategies.get(fieldName);
        if (strategy == null) {
            strategy = getDefaultStrategyForType(determineFieldType(userValue, otherValue));
        }
        
        if (strategy != null) {
            FieldConflict tempConflict = createFieldConflict(fieldName, baseValue, userValue, otherValue);
            return strategy.resolve(tempConflict);
        }
        
        // Fallback to user value
        return userValue;
    }
    
    /**
     * Creates a field conflict object
     */
    private FieldConflict createFieldConflict(String fieldName, Object baseValue, Object userValue, Object otherValue) {
        List<Object> conflictingValues = Arrays.asList(userValue, otherValue);
        FieldType fieldType = determineFieldType(userValue, otherValue);
        ConflictType conflictType = determineConflictType(baseValue, userValue, otherValue);
        
        return new FieldConflict(
            fieldName,
            fieldType,
            conflictType,
            baseValue,
            conflictingValues,
            LocalDateTime.now()
        );
    }
    
    /**
     * Determines field type from values
     */
    private FieldType determineFieldType(Object... values) {
        for (Object value : values) {
            if (value != null) {
                if (value instanceof String) return FieldType.STRING;
                if (value instanceof Integer || value instanceof Long) return FieldType.INTEGER;
                if (value instanceof BigDecimal || value instanceof Double || value instanceof Float) return FieldType.DECIMAL;
                if (value instanceof Boolean) return FieldType.BOOLEAN;
                if (value instanceof Date || value instanceof LocalDateTime) return FieldType.DATE;
            }
        }
        return FieldType.STRING; // Default
    }
    
    /**
     * Determines conflict type
     */
    private ConflictType determineConflictType(Object baseValue, Object userValue, Object otherValue) {
        boolean userAdded = baseValue == null && userValue != null;
        boolean otherAdded = baseValue == null && otherValue != null;
        boolean userDeleted = baseValue != null && userValue == null;
        boolean otherDeleted = baseValue != null && otherValue == null;
        
        if (userAdded && otherAdded) return ConflictType.ADD_ADD;
        if (userDeleted && otherDeleted) return ConflictType.DELETE_DELETE;
        if ((userAdded && otherDeleted) || (userDeleted && otherAdded)) return ConflictType.ADD_DELETE;
        
        return ConflictType.MODIFY_MODIFY;
    }
    
    /**
     * Gets default merge strategy for field type
     */
    private FieldMergeStrategy getDefaultStrategyForType(FieldType fieldType) {
        switch (fieldType) {
            case STRING:
                return new StringConcatenationStrategy();
            case INTEGER:
            case DECIMAL:
                return new NumericMaxStrategy();
            case DATE:
                return new LatestDateStrategy();
            case BOOLEAN:
                return new BooleanOrStrategy();
            default:
                return null;
        }
    }
    
    /**
     * Initializes field-specific merge strategies
     */
    private Map<String, FieldMergeStrategy> initializeFieldStrategies() {
        Map<String, FieldMergeStrategy> strategies = new HashMap<>();
        
        // NC-specific field strategies
        strategies.put("NC_SUMMARY", new StringConcatenationStrategy());
        strategies.put("NC_QTY_NC", new NumericMaxStrategy());
        strategies.put("NC_QTY_INSP", new NumericMaxStrategy());
        strategies.put("NC_PRIORITY", new PriorityMergeStrategy());
        strategies.put("DATE_MODIFIED", new LatestDateStrategy());
        strategies.put("NC_STATUS", new StatusMergeStrategy());
        
        return strategies;
    }
    
    /**
     * Initializes critical fields that require manual resolution
     */
    private Set<String> initializeCriticalFields() {
        return Set.of(
            "NCSN", // Primary key
            "NCNUMBER", // NC number
            "NC_STATUS", // Status changes
            "NC_TYPE", // NC type
            "NC_PN", // Part number
            "WHO_MODIFIED", // Audit fields
            "DATE_MODIFIED"
        );
    }
    
    // Inner classes for merge strategies
    
    private static class StringConcatenationStrategy implements FieldMergeStrategy {
        @Override
        public String getName() { return "String Concatenation"; }
        
        @Override
        public boolean isAutoResolvable(FieldConflict conflict) {
            return conflict.getFieldType() == FieldType.STRING;
        }
        
        @Override
        public boolean canAutoMerge(Object baseValue, Object userValue, Object otherValue) {
            return true; // Can always concatenate strings
        }
        
        @Override
        public Object resolve(FieldConflict conflict) {
            List<String> values = conflict.getConflictingValues().stream()
                .map(String::valueOf)
                .filter(StringUtils::isNotBlank)
                .distinct()
                .collect(Collectors.toList());
            
            return String.join(" | ", values);
        }
    }
    
    private static class NumericMaxStrategy implements FieldMergeStrategy {
        @Override
        public String getName() { return "Numeric Maximum"; }
        
        @Override
        public boolean isAutoResolvable(FieldConflict conflict) {
            return conflict.getFieldType() == FieldType.INTEGER || conflict.getFieldType() == FieldType.DECIMAL;
        }
        
        @Override
        public boolean canAutoMerge(Object baseValue, Object userValue, Object otherValue) {
            return true; // Can always take max
        }
        
        @Override
        public Object resolve(FieldConflict conflict) {
            return conflict.getConflictingValues().stream()
                .filter(Objects::nonNull)
                .map(v -> new BigDecimal(String.valueOf(v)))
                .max(BigDecimal::compareTo)
                .orElse(BigDecimal.ZERO);
        }
    }
    
    private static class LatestDateStrategy implements FieldMergeStrategy {
        @Override
        public String getName() { return "Latest Date"; }
        
        @Override
        public boolean isAutoResolvable(FieldConflict conflict) {
            return conflict.getFieldType() == FieldType.DATE;
        }
        
        @Override
        public boolean canAutoMerge(Object baseValue, Object userValue, Object otherValue) {
            return true;
        }
        
        @Override
        public Object resolve(FieldConflict conflict) {
            return conflict.getLatestValue();
        }
    }
    
    private static class BooleanOrStrategy implements FieldMergeStrategy {
        @Override
        public String getName() { return "Boolean OR"; }
        
        @Override
        public boolean isAutoResolvable(FieldConflict conflict) {
            return conflict.getFieldType() == FieldType.BOOLEAN;
        }
        
        @Override
        public boolean canAutoMerge(Object baseValue, Object userValue, Object otherValue) {
            return true;
        }
        
        @Override
        public Object resolve(FieldConflict conflict) {
            return conflict.getConflictingValues().stream()
                .filter(Objects::nonNull)
                .map(v -> Boolean.valueOf(String.valueOf(v)))
                .reduce(Boolean::logicalOr)
                .orElse(false);
        }
    }
    
    private static class PriorityMergeStrategy implements FieldMergeStrategy {
        private final Map<String, Integer> priorityLevels = Map.of(
            "LOW", 1, "MEDIUM", 2, "HIGH", 3, "CRITICAL", 4
        );
        
        @Override
        public String getName() { return "Priority Highest"; }
        
        @Override
        public boolean isAutoResolvable(FieldConflict conflict) {
            return true;
        }
        
        @Override
        public boolean canAutoMerge(Object baseValue, Object userValue, Object otherValue) {
            return true;
        }
        
        @Override
        public Object resolve(FieldConflict conflict) {
            return conflict.getConflictingValues().stream()
                .filter(Objects::nonNull)
                .map(String::valueOf)
                .max((p1, p2) -> Integer.compare(
                    priorityLevels.getOrDefault(p1, 0),
                    priorityLevels.getOrDefault(p2, 0)
                ))
                .orElse("MEDIUM");
        }
    }
    
    private static class StatusMergeStrategy implements FieldMergeStrategy {
        @Override
        public String getName() { return "Status Workflow"; }
        
        @Override
        public boolean isAutoResolvable(FieldConflict conflict) {
            return false; // Status conflicts always require manual resolution
        }
        
        @Override
        public boolean canAutoMerge(Object baseValue, Object userValue, Object otherValue) {
            return false;
        }
        
        @Override
        public Object resolve(FieldConflict conflict) {
            // Should not be called since isAutoResolvable returns false
            return conflict.getBaseValue();
        }
    }
}