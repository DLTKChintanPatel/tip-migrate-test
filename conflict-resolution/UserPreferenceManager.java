package com.tiptech.tipqadatamodel.conflictresolution;

import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 * User Preference Manager for Conflict Resolution
 * 
 * Manages user preferences for automatic conflict resolution.
 * Allows users to define rules for how conflicts should be resolved
 * automatically based on field types, conflict types, and scenarios.
 * 
 * Features:
 * - Field-specific resolution preferences
 * - Conflict type-based rules
 * - User-specific and role-based preferences
 * - Preference learning from user decisions
 * - Preference inheritance and overrides
 */
public class UserPreferenceManager {
    
    private static final Logger logger = LogManager.getLogger(UserPreferenceManager.class);
    
    private final UserPreferenceDAO preferenceDAO;
    private final Map<String, UserPreferenceCache> userPreferenceCache;
    private final Map<String, RolePreferences> rolePreferences;
    
    public UserPreferenceManager() {
        this.preferenceDAO = new UserPreferenceDAO();
        this.userPreferenceCache = new ConcurrentHashMap<>();
        this.rolePreferences = initializeRolePreferences();
    }
    
    /**
     * Gets user preference for a specific field and conflict type
     */
    public ResolutionPreference getUserPreference(String userId, String fieldName, ConflictType conflictType) {
        UserPreferenceCache cache = getUserPreferenceCache(userId);
        
        // Check for exact field + conflict type preference
        String specificKey = createPreferenceKey(fieldName, conflictType);
        ResolutionPreference preference = cache.getPreference(specificKey);
        if (preference != null) {
            logger.debug("Found specific preference for user: {} field: {} conflict: {}", 
                        userId, fieldName, conflictType);
            return preference;
        }
        
        // Check for field-level preference (any conflict type)
        String fieldKey = createPreferenceKey(fieldName, null);
        preference = cache.getPreference(fieldKey);
        if (preference != null) {
            logger.debug("Found field preference for user: {} field: {}", userId, fieldName);
            return preference;
        }
        
        // Check for conflict type preference (any field)
        String conflictKey = createPreferenceKey(null, conflictType);
        preference = cache.getPreference(conflictKey);
        if (preference != null) {
            logger.debug("Found conflict type preference for user: {} conflict: {}", userId, conflictType);
            return preference;
        }
        
        // Check role-based preferences
        preference = getRoleBasedPreference(userId, fieldName, conflictType);
        if (preference != null) {
            logger.debug("Found role-based preference for user: {} field: {} conflict: {}", 
                        userId, fieldName, conflictType);
            return preference;
        }
        
        logger.debug("No preference found for user: {} field: {} conflict: {}", userId, fieldName, conflictType);
        return null;
    }
    
    /**
     * Saves user preference for conflict resolution
     */
    public void saveUserPreference(String userId, String fieldName, ResolutionPreferenceType preferenceType) {
        saveUserPreference(userId, fieldName, null, preferenceType, true);
    }
    
    /**
     * Saves user preference with specific conflict type
     */
    public void saveUserPreference(String userId, String fieldName, ConflictType conflictType, 
                                 ResolutionPreferenceType preferenceType, boolean autoApplicable) {
        ResolutionPreference preference = new ResolutionPreference(
            preferenceType,
            autoApplicable,
            LocalDateTime.now(),
            1 // initial confidence
        );
        
        String preferenceKey = createPreferenceKey(fieldName, conflictType);
        
        // Update cache
        UserPreferenceCache cache = getUserPreferenceCache(userId);
        cache.setPreference(preferenceKey, preference);
        
        // Persist to database
        UserPreference userPreference = new UserPreference(
            UUID.randomUUID().toString(),
            userId,
            fieldName,
            conflictType,
            preferenceType,
            autoApplicable,
            LocalDateTime.now(),
            1.0
        );
        
        preferenceDAO.saveUserPreference(userPreference);
        
        logger.info("Saved user preference - User: {} Field: {} Conflict: {} Type: {}", 
                   userId, fieldName, conflictType, preferenceType);
    }
    
    /**
     * Updates preference confidence based on user satisfaction
     */
    public void updatePreferenceConfidence(String userId, String fieldName, ConflictType conflictType, 
                                         boolean satisfied) {
        String preferenceKey = createPreferenceKey(fieldName, conflictType);
        UserPreferenceCache cache = getUserPreferenceCache(userId);
        
        ResolutionPreference preference = cache.getPreference(preferenceKey);
        if (preference != null) {
            double newConfidence = satisfied ? 
                Math.min(1.0, preference.getConfidence() + 0.1) :
                Math.max(0.0, preference.getConfidence() - 0.2);
            
            preference.setConfidence(newConfidence);
            
            // Update in database
            preferenceDAO.updatePreferenceConfidence(userId, fieldName, conflictType, newConfidence);
            
            logger.debug("Updated preference confidence - User: {} Field: {} Confidence: {}", 
                        userId, fieldName, newConfidence);
        }
    }
    
    /**
     * Learns preferences from user decisions
     */
    public void learnFromUserDecision(String userId, String fieldName, ConflictType conflictType,
                                    FieldResolutionDecision decision) {
        if (!decision.isSaveAsPreference()) {
            return;
        }
        
        ResolutionPreferenceType preferenceType = inferPreferenceType(decision);
        if (preferenceType != null) {
            // Check if preference already exists
            ResolutionPreference existingPreference = getUserPreference(userId, fieldName, conflictType);
            
            if (existingPreference != null && existingPreference.getType() == preferenceType) {
                // Strengthen existing preference
                updatePreferenceConfidence(userId, fieldName, conflictType, true);
            } else {
                // Create new preference or override existing one
                saveUserPreference(userId, fieldName, conflictType, preferenceType, true);
            }
            
            logger.info("Learned preference from user decision - User: {} Field: {} Type: {}", 
                       userId, fieldName, preferenceType);
        }
    }
    
    /**
     * Gets all preferences for a user
     */
    public List<UserPreference> getUserPreferences(String userId) {
        return preferenceDAO.getUserPreferences(userId);
    }
    
    /**
     * Deletes a user preference
     */
    public boolean deleteUserPreference(String userId, String fieldName, ConflictType conflictType) {
        String preferenceKey = createPreferenceKey(fieldName, conflictType);
        
        // Remove from cache
        UserPreferenceCache cache = getUserPreferenceCache(userId);
        cache.removePreference(preferenceKey);
        
        // Remove from database
        boolean deleted = preferenceDAO.deleteUserPreference(userId, fieldName, conflictType);
        
        if (deleted) {
            logger.info("Deleted user preference - User: {} Field: {} Conflict: {}", 
                       userId, fieldName, conflictType);
        }
        
        return deleted;
    }
    
    /**
     * Exports user preferences for backup or transfer
     */
    public UserPreferenceExport exportUserPreferences(String userId) {
        List<UserPreference> preferences = getUserPreferences(userId);
        return new UserPreferenceExport(userId, preferences, LocalDateTime.now());
    }
    
    /**
     * Imports user preferences from export
     */
    public void importUserPreferences(UserPreferenceExport export, boolean overwriteExisting) {
        String userId = export.getUserId();
        
        for (UserPreference preference : export.getPreferences()) {
            if (!overwriteExisting) {
                // Check if preference already exists
                ResolutionPreference existing = getUserPreference(
                    userId, preference.getFieldName(), preference.getConflictType()
                );
                if (existing != null) {
                    continue; // Skip existing preferences
                }
            }
            
            saveUserPreference(
                userId,
                preference.getFieldName(),
                preference.getConflictType(),
                preference.getPreferenceType(),
                preference.isAutoApplicable()
            );
        }
        
        logger.info("Imported {} preferences for user: {}", export.getPreferences().size(), userId);
    }
    
    /**
     * Gets preference statistics for analytics
     */
    public PreferenceStatistics getPreferenceStatistics(String userId) {
        List<UserPreference> preferences = getUserPreferences(userId);
        
        PreferenceStatistics stats = new PreferenceStatistics();
        stats.setTotalPreferences(preferences.size());
        
        Map<ResolutionPreferenceType, Long> typeCounts = new HashMap<>();
        Map<String, Long> fieldCounts = new HashMap<>();
        double totalConfidence = 0.0;
        
        for (UserPreference preference : preferences) {
            typeCounts.merge(preference.getPreferenceType(), 1L, Long::sum);
            fieldCounts.merge(preference.getFieldName(), 1L, Long::sum);
            totalConfidence += preference.getConfidence();
        }
        
        stats.setPreferenceTypeCounts(typeCounts);
        stats.setFieldPreferenceCounts(fieldCounts);
        stats.setAverageConfidence(preferences.isEmpty() ? 0.0 : totalConfidence / preferences.size());
        
        return stats;
    }
    
    // Helper methods
    
    private UserPreferenceCache getUserPreferenceCache(String userId) {
        return userPreferenceCache.computeIfAbsent(userId, this::loadUserPreferenceCache);
    }
    
    private UserPreferenceCache loadUserPreferenceCache(String userId) {
        List<UserPreference> preferences = preferenceDAO.getUserPreferences(userId);
        UserPreferenceCache cache = new UserPreferenceCache(userId);
        
        for (UserPreference preference : preferences) {
            String key = createPreferenceKey(preference.getFieldName(), preference.getConflictType());
            ResolutionPreference resolutionPreference = new ResolutionPreference(
                preference.getPreferenceType(),
                preference.isAutoApplicable(),
                preference.getCreatedAt(),
                preference.getConfidence()
            );
            cache.setPreference(key, resolutionPreference);
        }
        
        logger.debug("Loaded {} preferences for user: {}", preferences.size(), userId);
        return cache;
    }
    
    private String createPreferenceKey(String fieldName, ConflictType conflictType) {
        return (fieldName != null ? fieldName : "*") + ":" + 
               (conflictType != null ? conflictType.toString() : "*");
    }
    
    private ResolutionPreference getRoleBasedPreference(String userId, String fieldName, ConflictType conflictType) {
        // Get user roles (this would integrate with the existing user management system)
        List<String> userRoles = getUserRoles(userId);
        
        for (String role : userRoles) {
            RolePreferences rolePrefs = rolePreferences.get(role);
            if (rolePrefs != null) {
                ResolutionPreference preference = rolePrefs.getPreference(fieldName, conflictType);
                if (preference != null) {
                    return preference;
                }
            }
        }
        
        return null;
    }
    
    private List<String> getUserRoles(String userId) {
        // This would integrate with the existing user management system
        // For now, return a default role
        return Arrays.asList("USER");
    }
    
    private ResolutionPreferenceType inferPreferenceType(FieldResolutionDecision decision) {
        switch (decision.getDecisionType()) {
            case TAKE_FIRST:
                return ResolutionPreferenceType.TAKE_FIRST;
            case TAKE_LATEST:
                return ResolutionPreferenceType.TAKE_LATEST;
            case TAKE_LONGEST:
                return ResolutionPreferenceType.TAKE_LONGEST;
            case TAKE_NUMERIC_MAX:
                return ResolutionPreferenceType.TAKE_NUMERIC_MAX;
            case TAKE_NUMERIC_MIN:
                return ResolutionPreferenceType.TAKE_NUMERIC_MIN;
            case CONCATENATE:
                return ResolutionPreferenceType.CONCATENATE;
            default:
                return null;
        }
    }
    
    private Map<String, RolePreferences> initializeRolePreferences() {
        Map<String, RolePreferences> rolePrefs = new HashMap<>();
        
        // Quality Engineer preferences
        RolePreferences qePrefs = new RolePreferences("QUALITY_ENGINEER");
        qePrefs.addPreference("NC_STATUS", ConflictType.MODIFY_MODIFY, 
                            new ResolutionPreference(ResolutionPreferenceType.MANUAL_REVIEW, false, 
                                                   LocalDateTime.now(), 1.0));
        qePrefs.addPreference("NC_PRIORITY", ConflictType.MODIFY_MODIFY,
                            new ResolutionPreference(ResolutionPreferenceType.TAKE_NUMERIC_MAX, true,
                                                   LocalDateTime.now(), 0.9));
        rolePrefs.put("QUALITY_ENGINEER", qePrefs);
        
        // Inspector preferences
        RolePreferences inspectorPrefs = new RolePreferences("INSPECTOR");
        inspectorPrefs.addPreference("NC_QTY_NC", ConflictType.MODIFY_MODIFY,
                                   new ResolutionPreference(ResolutionPreferenceType.TAKE_NUMERIC_MAX, true,
                                                          LocalDateTime.now(), 0.8));
        inspectorPrefs.addPreference("NC_SUMMARY", ConflictType.MODIFY_MODIFY,
                                   new ResolutionPreference(ResolutionPreferenceType.CONCATENATE, true,
                                                          LocalDateTime.now(), 0.7));
        rolePrefs.put("INSPECTOR", inspectorPrefs);
        
        // Manager preferences
        RolePreferences managerPrefs = new RolePreferences("MANAGER");
        managerPrefs.addPreference("*", ConflictType.MODIFY_MODIFY,
                                 new ResolutionPreference(ResolutionPreferenceType.MANUAL_REVIEW, false,
                                                        LocalDateTime.now(), 1.0));
        rolePrefs.put("MANAGER", managerPrefs);
        
        return rolePrefs;
    }
    
    // Inner classes
    
    private static class UserPreferenceCache {
        private final String userId;
        private final Map<String, ResolutionPreference> preferences;
        private LocalDateTime lastUpdated;
        
        public UserPreferenceCache(String userId) {
            this.userId = userId;
            this.preferences = new ConcurrentHashMap<>();
            this.lastUpdated = LocalDateTime.now();
        }
        
        public ResolutionPreference getPreference(String key) {
            return preferences.get(key);
        }
        
        public void setPreference(String key, ResolutionPreference preference) {
            preferences.put(key, preference);
            lastUpdated = LocalDateTime.now();
        }
        
        public void removePreference(String key) {
            preferences.remove(key);
            lastUpdated = LocalDateTime.now();
        }
        
        public String getUserId() { return userId; }
        public LocalDateTime getLastUpdated() { return lastUpdated; }
    }
    
    private static class RolePreferences {
        private final String roleName;
        private final Map<String, ResolutionPreference> preferences;
        
        public RolePreferences(String roleName) {
            this.roleName = roleName;
            this.preferences = new HashMap<>();
        }
        
        public void addPreference(String fieldName, ConflictType conflictType, ResolutionPreference preference) {
            String key = (fieldName != null ? fieldName : "*") + ":" + 
                        (conflictType != null ? conflictType.toString() : "*");
            preferences.put(key, preference);
        }
        
        public ResolutionPreference getPreference(String fieldName, ConflictType conflictType) {
            // Try exact match first
            String exactKey = fieldName + ":" + conflictType.toString();
            ResolutionPreference preference = preferences.get(exactKey);
            if (preference != null) return preference;
            
            // Try field wildcard
            String fieldKey = fieldName + ":*";
            preference = preferences.get(fieldKey);
            if (preference != null) return preference;
            
            // Try conflict type wildcard
            String conflictKey = "*:" + conflictType.toString();
            preference = preferences.get(conflictKey);
            if (preference != null) return preference;
            
            // Try full wildcard
            return preferences.get("*:*");
        }
        
        public String getRoleName() { return roleName; }
    }
}