package com.tip.repository;

import com.tip.entity.NlsSetting;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
 * Spring Data JPA Repository for Natural Language Search (NLS) configuration settings.
 * 
 * This repository provides data access methods for managing system configuration,
 * supporting both global settings and module-specific overrides. It implements
 * hierarchical setting resolution where module-specific settings take precedence
 * over global settings, enabling flexible system configuration.
 * 
 * Key Features:
 * - Hierarchical setting resolution (module-specific → global)
 * - Global and module-specific setting management
 * - Type-safe setting retrieval with fallback support
 * - Configuration auditing and change tracking
 * - Performance-optimized queries
 * 
 * @author TIP Smart Search Team
 * @version 1.0
 */
@Repository
public interface NlsSettingRepository extends JpaRepository<NlsSetting, Long> {
    
    // ============================================================================
    // BASIC SETTING QUERIES
    // ============================================================================
    
    /**
     * Finds a setting by name and module type.
     * Returns module-specific setting if it exists.
     * 
     * @param name The setting name
     * @param moduleType The module type (can be null for global settings)
     * @return Optional containing the setting, or empty if not found
     */
    Optional<NlsSetting> findByNameAndModuleType(String name, String moduleType);
    
    /**
     * Finds a global setting by name (where moduleType is null).
     * 
     * @param name The setting name
     * @return Optional containing the global setting, or empty if not found
     */
    Optional<NlsSetting> findByNameAndModuleTypeIsNull(String name);
    
    /**
     * Finds all settings for a specific module.
     * Returns only module-specific settings, not global ones.
     * 
     * @param moduleType The module type
     * @return List of module-specific settings
     */
    List<NlsSetting> findByModuleType(String moduleType);
    
    /**
     * Finds all global settings (where moduleType is null).
     * 
     * @return List of all global settings
     */
    List<NlsSetting> findByModuleTypeIsNull();
    
    /**
     * Finds settings by name pattern using LIKE operator.
     * Useful for finding related settings (e.g., all "ai.*" settings).
     * 
     * @param namePattern The pattern to search for (SQL LIKE syntax)
     * @return List of settings matching the pattern
     */
    @Query("SELECT s FROM NlsSetting s WHERE s.name LIKE :namePattern ORDER BY s.moduleType, s.name")
    List<NlsSetting> findByNamePattern(@Param("namePattern") String namePattern);
    
    // ============================================================================
    // HIERARCHICAL SETTING RESOLUTION
    // ============================================================================
    
    /**
     * Finds a setting with module-to-global fallback resolution.
     * This is the primary method for retrieving settings in the application.
     * It first looks for a module-specific setting, then falls back to global.
     * 
     * @param name The setting name
     * @param moduleType The module type to check first
     * @return Optional containing the best available setting (module-specific or global)
     */
    @Query("SELECT s FROM NlsSetting s WHERE s.name = :name AND " +
           "(s.moduleType = :moduleType OR s.moduleType IS NULL) " +
           "ORDER BY s.moduleType NULLS LAST")
    List<NlsSetting> findSettingWithFallback(@Param("name") String name, @Param("moduleType") String moduleType);
    
    /**
     * Gets all effective settings for a module.
     * Returns module-specific settings where they exist, otherwise global settings.
     * This provides a complete configuration view for a module.
     * 
     * @param moduleType The module type
     * @return List of effective settings for the module
     */
    @Query("SELECT s FROM NlsSetting s WHERE " +
           "s.name IN (SELECT DISTINCT s2.name FROM NlsSetting s2) AND " +
           "(s.moduleType = :moduleType OR " +
           " (s.moduleType IS NULL AND s.name NOT IN " +
           "  (SELECT s3.name FROM NlsSetting s3 WHERE s3.moduleType = :moduleType))) " +
           "ORDER BY s.name")
    List<NlsSetting> findEffectiveSettingsForModule(@Param("moduleType") String moduleType);
    
    /**
     * Checks if a module-specific override exists for a setting.
     * 
     * @param name The setting name
     * @param moduleType The module type
     * @return true if a module-specific setting exists
     */
    default boolean hasModuleOverride(String name, String moduleType) {
        return findByNameAndModuleType(name, moduleType).isPresent();
    }
    
    // ============================================================================
    // ADMINISTRATIVE QUERIES
    // ============================================================================
    
    /**
     * Finds all settings modified by a specific user.
     * Useful for auditing changes and user activity tracking.
     * 
     * @param userId The ID of the user who modified settings
     * @return List of settings modified by the specified user
     */
    List<NlsSetting> findByModifiedByOrderByModifiedAtDesc(Long userId);
    
    /**
     * Finds settings modified within a specific date range.
     * Useful for change tracking and auditing.
     * 
     * @param startDate Start of the date range
     * @param endDate End of the date range
     * @return List of settings modified within the date range
     */
    @Query("SELECT s FROM NlsSetting s WHERE s.modifiedAt >= :startDate AND s.modifiedAt <= :endDate ORDER BY s.modifiedAt DESC")
    List<NlsSetting> findByModifiedAtBetween(@Param("startDate") LocalDateTime startDate,
                                            @Param("endDate") LocalDateTime endDate);
    
    /**
     * Gets a summary of settings by module.
     * Returns statistics about global vs module-specific settings.
     * 
     * @return List of objects containing module setting statistics
     */
    @Query("SELECT " +
           "COALESCE(s.moduleType, 'GLOBAL') as moduleType, " +
           "COUNT(s) as settingCount " +
           "FROM NlsSetting s " +
           "GROUP BY s.moduleType " +
           "ORDER BY s.moduleType NULLS FIRST")
    List<Object[]> getSettingStatisticsByModule();
    
    /**
     * Finds settings that have both global and module-specific values.
     * Useful for identifying configuration overrides.
     * 
     * @return List of setting names that have both global and module-specific versions
     */
    @Query("SELECT DISTINCT s1.name FROM NlsSetting s1 " +
           "WHERE s1.moduleType IS NULL " +
           "AND EXISTS (SELECT 1 FROM NlsSetting s2 WHERE s2.name = s1.name AND s2.moduleType IS NOT NULL)")
    List<String> findSettingsWithOverrides();
    
    // ============================================================================
    // VALIDATION AND MAINTENANCE QUERIES
    // ============================================================================
    
    /**
     * Finds duplicate settings within the same module scope.
     * Should return empty list if unique constraint is working properly.
     * 
     * @return List of setting names that have duplicates (indicates data integrity issue)
     */
    @Query("SELECT s.name, s.moduleType, COUNT(s) as duplicateCount " +
           "FROM NlsSetting s " +
           "GROUP BY s.name, s.moduleType " +
           "HAVING COUNT(s) > 1")
    List<Object[]> findDuplicateSettings();
    
    /**
     * Finds orphaned module settings (module-specific settings for modules with no active prompts).
     * Useful for cleanup operations.
     * 
     * @return List of settings for modules that may no longer be active
     */
    @Query("SELECT s FROM NlsSetting s WHERE s.moduleType IS NOT NULL " +
           "AND s.moduleType NOT IN (SELECT DISTINCT p.moduleType FROM NlsPrompt p WHERE p.isActive = true)")
    List<NlsSetting> findOrphanedModuleSettings();
    
    /**
     * Counts total number of settings by type.
     * 
     * @return Array with [globalCount, moduleSpecificCount]
     */
    @Query("SELECT " +
           "SUM(CASE WHEN s.moduleType IS NULL THEN 1 ELSE 0 END) as globalCount, " +
           "SUM(CASE WHEN s.moduleType IS NOT NULL THEN 1 ELSE 0 END) as moduleCount " +
           "FROM NlsSetting s")
    Object[] countSettingsByType();
    
    // ============================================================================
    // CONFIGURATION EXPORT/IMPORT QUERIES
    // ============================================================================
    
    /**
     * Gets all settings in a structured format for export.
     * Useful for configuration backup and environment migration.
     * 
     * @return List of all settings ordered by module type and name
     */
    @Query("SELECT s FROM NlsSetting s ORDER BY s.moduleType NULLS FIRST, s.name")
    List<NlsSetting> findAllForExport();
    
    /**
     * Finds settings that match a specific naming convention.
     * Useful for exporting related configuration groups.
     * 
     * @param prefix The setting name prefix (e.g., "ai.", "cache.")
     * @return List of settings with names starting with the prefix
     */
    @Query("SELECT s FROM NlsSetting s WHERE s.name LIKE CONCAT(:prefix, '%') ORDER BY s.moduleType, s.name")
    List<NlsSetting> findByNamePrefix(@Param("prefix") String prefix);
    
    // ============================================================================
    // DEFAULT METHOD IMPLEMENTATIONS
    // ============================================================================
    
    /**
     * Primary method for retrieving settings with fallback logic.
     * First checks for module-specific setting, then falls back to global.
     * 
     * @param name The setting name
     * @param moduleType The module type (null for global-only lookup)
     * @return Optional containing the best available setting
     */
    default Optional<NlsSetting> findSetting(String name, String moduleType) {
        if (moduleType == null) {
            // Only look for global setting
            return findByNameAndModuleTypeIsNull(name);
        }
        
        // Look for module-specific first, then global
        List<NlsSetting> candidates = findSettingWithFallback(name, moduleType);
        return candidates.isEmpty() ? Optional.empty() : Optional.of(candidates.get(0));
    }
    
    /**
     * Gets a setting value as a string with fallback logic.
     * 
     * @param name The setting name
     * @param moduleType The module type
     * @param defaultValue Default value if setting not found
     * @return The setting value or default value
     */
    default String getSettingValue(String name, String moduleType, String defaultValue) {
        return findSetting(name, moduleType)
                .map(NlsSetting::getValue)
                .orElse(defaultValue);
    }
    
    /**
     * Gets a setting value as an integer with fallback logic.
     * 
     * @param name The setting name
     * @param moduleType The module type
     * @param defaultValue Default value if setting not found or not parseable
     * @return The setting value as integer or default value
     */
    default Integer getSettingValueAsInteger(String name, String moduleType, Integer defaultValue) {
        try {
            return findSetting(name, moduleType)
                    .map(NlsSetting::getIntegerValue)
                    .orElse(defaultValue);
        } catch (IllegalArgumentException e) {
            return defaultValue;
        }
    }
    
    /**
     * Gets a setting value as a double with fallback logic.
     * 
     * @param name The setting name
     * @param moduleType The module type
     * @param defaultValue Default value if setting not found or not parseable
     * @return The setting value as double or default value
     */
    default Double getSettingValueAsDouble(String name, String moduleType, Double defaultValue) {
        try {
            return findSetting(name, moduleType)
                    .map(NlsSetting::getDoubleValue)
                    .orElse(defaultValue);
        } catch (IllegalArgumentException e) {
            return defaultValue;
        }
    }
    
    /**
     * Gets a setting value as a boolean with fallback logic.
     * 
     * @param name The setting name
     * @param moduleType The module type
     * @param defaultValue Default value if setting not found or not parseable
     * @return The setting value as boolean or default value
     */
    default Boolean getSettingValueAsBoolean(String name, String moduleType, Boolean defaultValue) {
        try {
            return findSetting(name, moduleType)
                    .map(NlsSetting::getBooleanValue)
                    .orElse(defaultValue);
        } catch (IllegalArgumentException e) {
            return defaultValue;
        }
    }
    
    /**
     * Checks if a setting exists (either global or module-specific).
     * 
     * @param name The setting name
     * @param moduleType The module type
     * @return true if the setting exists
     */
    default boolean settingExists(String name, String moduleType) {
        return findSetting(name, moduleType).isPresent();
    }
    
    /**
     * Gets all setting names that exist in the system.
     * Useful for configuration validation and administration.
     * 
     * @return List of unique setting names
     */
    @Query("SELECT DISTINCT s.name FROM NlsSetting s ORDER BY s.name")
    List<String> findAllSettingNames();
    
    /**
     * Gets all module types that have specific settings.
     * 
     * @return List of module types with custom settings
     */
    @Query("SELECT DISTINCT s.moduleType FROM NlsSetting s WHERE s.moduleType IS NOT NULL ORDER BY s.moduleType")
    List<String> findModuleTypesWithSettings();
}