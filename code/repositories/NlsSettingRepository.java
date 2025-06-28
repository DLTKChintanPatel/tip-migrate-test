package com.tip.repository;

import com.tip.entity.NlsSetting;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * JPA Repository interface for NlsSetting entities
 * Provides data access methods for configuration settings with module fallback support
 * 
 * @author Agent 2 - JPA Entity and Repository Agent
 * @version 1.0
 * @since 2025-06-28
 */
@Repository
public interface NlsSettingRepository extends JpaRepository<NlsSetting, Long> {

    /**
     * Find setting by name and specific module type
     * 
     * @param name the setting name
     * @param moduleType the module type
     * @return Optional containing the setting, or empty if not found
     */
    Optional<NlsSetting> findByNameAndModuleType(String name, String moduleType);

    /**
     * Find global setting by name (module type is null)
     * 
     * @param name the setting name
     * @return Optional containing the global setting, or empty if not found
     */
    Optional<NlsSetting> findByNameAndModuleTypeIsNull(String name);

    /**
     * Find all settings for a specific module type
     * 
     * @param moduleType the module type
     * @return List of module-specific settings
     */
    List<NlsSetting> findByModuleTypeOrderByNameAsc(String moduleType);

    /**
     * Find all global settings (module type is null)
     * 
     * @return List of global settings
     */
    List<NlsSetting> findByModuleTypeIsNullOrderByNameAsc();

    /**
     * Find setting by business PK
     * 
     * @param nlsSettingsPk the business primary key
     * @return Optional containing the setting, or empty if not found
     */
    Optional<NlsSetting> findByNlsSettingsPk(Long nlsSettingsPk);

    /**
     * Find all settings with a specific name across all modules
     * Useful for seeing how a setting varies by module
     * 
     * @param name the setting name
     * @return List of settings with the given name
     */
    List<NlsSetting> findByNameOrderByModuleTypeAsc(String name);

    /**
     * Search settings by name pattern
     * 
     * @param namePattern the pattern to search for (supports SQL LIKE wildcards)
     * @return List of matching settings
     */
    @Query("SELECT s FROM NlsSetting s WHERE LOWER(s.name) LIKE LOWER(:namePattern) ORDER BY s.name, s.moduleType")
    List<NlsSetting> findByNameLikeIgnoreCase(@Param("namePattern") String namePattern);

    /**
     * Search settings by description content
     * 
     * @param searchText the text to search for in descriptions
     * @return List of settings with matching descriptions
     */
    @Query("SELECT s FROM NlsSetting s WHERE LOWER(s.description) LIKE LOWER(CONCAT('%', :searchText, '%')) " +
           "ORDER BY s.name, s.moduleType")
    List<NlsSetting> searchByDescription(@Param("searchText") String searchText);

    /**
     * Find settings by value pattern
     * Useful for finding all settings with boolean values, numeric ranges, etc.
     * 
     * @param valuePattern the pattern to search for in values
     * @return List of settings with matching values
     */
    @Query("SELECT s FROM NlsSetting s WHERE LOWER(s.value) LIKE LOWER(:valuePattern) ORDER BY s.name, s.moduleType")
    List<NlsSetting> findByValueLike(@Param("valuePattern") String valuePattern);

    /**
     * Get all distinct setting names
     * Useful for administrative purposes and setting management
     * 
     * @return List of distinct setting names
     */
    @Query("SELECT DISTINCT s.name FROM NlsSetting s ORDER BY s.name")
    List<String> findDistinctSettingNames();

    /**
     * Get all distinct module types that have settings
     * 
     * @return List of module types with settings (excludes null for global)
     */
    @Query("SELECT DISTINCT s.moduleType FROM NlsSetting s WHERE s.moduleType IS NOT NULL ORDER BY s.moduleType")
    List<String> findDistinctModuleTypes();

    /**
     * Count settings by module type
     * 
     * @param moduleType the module type (can be null for global settings)
     * @return count of settings for the module
     */
    long countByModuleType(String moduleType);

    /**
     * Count global settings
     * 
     * @return count of global settings
     */
    long countByModuleTypeIsNull();

    /**
     * Find settings modified by a specific user
     * 
     * @param modifiedBy the user ID who modified the settings
     * @return List of settings modified by the user
     */
    List<NlsSetting> findByModifiedByOrderByModifiedAtDesc(Long modifiedBy);

    /**
     * Find recently modified settings
     * 
     * @param daysBack number of days to look back from current date
     * @return List of recently modified settings
     */
    @Query("SELECT s FROM NlsSetting s WHERE s.modifiedAt >= CURRENT_TIMESTAMP - :daysBack DAY " +
           "ORDER BY s.modifiedAt DESC")
    List<NlsSetting> findRecentlyModifiedSettings(@Param("daysBack") int daysBack);

    /**
     * Find settings that might contain sensitive data
     * Based on setting name patterns
     * 
     * @return List of potentially sensitive settings
     */
    @Query("SELECT s FROM NlsSetting s WHERE " +
           "LOWER(s.name) LIKE '%password%' OR " +
           "LOWER(s.name) LIKE '%key%' OR " +
           "LOWER(s.name) LIKE '%secret%' OR " +
           "LOWER(s.name) LIKE '%token%' " +
           "ORDER BY s.name, s.moduleType")
    List<NlsSetting> findSensitiveSettings();

    /**
     * Core method for finding settings with module fallback logic
     * First tries to find module-specific setting, then falls back to global
     * This is the primary method for configuration lookup
     * 
     * @param name the setting name
     * @param moduleType the module type (can be null)
     * @return Optional containing the setting (module-specific or global), or empty if not found
     */
    @Query("SELECT s FROM NlsSetting s WHERE s.name = :name AND " +
           "(s.moduleType = :moduleType OR (s.moduleType IS NULL AND NOT EXISTS " +
           "(SELECT s2 FROM NlsSetting s2 WHERE s2.name = :name AND s2.moduleType = :moduleType))) " +
           "ORDER BY s.moduleType NULLS LAST")
    Optional<NlsSetting> findSettingWithFallback(@Param("name") String name, @Param("moduleType") String moduleType);

    /**
     * Get effective configuration for a module
     * Returns both module-specific and global settings, with module-specific taking precedence
     * 
     * @param moduleType the module type
     * @return List of effective settings for the module
     */
    @Query("SELECT s FROM NlsSetting s WHERE " +
           "s.moduleType = :moduleType OR " +
           "(s.moduleType IS NULL AND s.name NOT IN " +
           "(SELECT s2.name FROM NlsSetting s2 WHERE s2.moduleType = :moduleType)) " +
           "ORDER BY s.name, s.moduleType NULLS LAST")
    List<NlsSetting> getEffectiveConfigurationForModule(@Param("moduleType") String moduleType);

    /**
     * Check if a module-specific setting exists
     * 
     * @param name the setting name
     * @param moduleType the module type
     * @return true if module-specific setting exists
     */
    boolean existsByNameAndModuleType(String name, String moduleType);

    /**
     * Check if a global setting exists
     * 
     * @param name the setting name
     * @return true if global setting exists
     */
    boolean existsByNameAndModuleTypeIsNull(String name);

    /**
     * Get configuration summary statistics
     * Returns counts of settings by module
     * 
     * @return List of Object arrays containing [moduleType, settingCount]
     */
    @Query("SELECT COALESCE(s.moduleType, 'Global'), COUNT(s) FROM NlsSetting s " +
           "GROUP BY s.moduleType ORDER BY s.moduleType NULLS FIRST")
    List<Object[]> getConfigurationSummary();

    /**
     * Find settings with default values that might need customization
     * Looks for common default patterns
     * 
     * @return List of settings that might have default values
     */
    @Query("SELECT s FROM NlsSetting s WHERE " +
           "s.value IN ('true', 'false', '0', '1', 'default', 'none', 'null', '') OR " +
           "s.value LIKE 'default_%' OR " +
           "s.value LIKE 'sample_%' " +
           "ORDER BY s.name, s.moduleType")
    List<NlsSetting> findSettingsWithDefaultValues();

    /**
     * Find orphaned settings (module types that don't exist in prompts)
     * Helps identify settings for modules that are no longer used
     * 
     * @return List of settings for potentially unused modules
     */
    @Query("SELECT s FROM NlsSetting s WHERE s.moduleType IS NOT NULL AND " +
           "s.moduleType NOT IN (SELECT DISTINCT p.moduleType FROM NlsPrompt p) " +
           "ORDER BY s.moduleType, s.name")
    List<NlsSetting> findOrphanedSettings();

    /**
     * Default method implementation for finding setting with module fallback
     * Provides the core configuration lookup functionality
     * 
     * @param name the setting name
     * @param moduleType the module type (null for global only)
     * @return Optional containing the best matching setting
     */
    default Optional<NlsSetting> findSetting(String name, String moduleType) {
        if (moduleType == null) {
            // If no module specified, only look for global settings
            return findByNameAndModuleTypeIsNull(name);
        }
        
        // Try module-specific first, then global fallback
        Optional<NlsSetting> moduleSetting = findByNameAndModuleType(name, moduleType);
        if (moduleSetting.isPresent()) {
            return moduleSetting;
        }
        return findByNameAndModuleTypeIsNull(name);
    }

    /**
     * Default method to get setting value with fallback and default
     * 
     * @param name the setting name
     * @param moduleType the module type
     * @param defaultValue the default value if setting not found
     * @return the setting value or default value
     */
    default String getSettingValue(String name, String moduleType, String defaultValue) {
        return findSetting(name, moduleType)
                .map(NlsSetting::getValue)
                .orElse(defaultValue);
    }

    /**
     * Default method to get integer setting value with fallback
     * 
     * @param name the setting name
     * @param moduleType the module type
     * @param defaultValue the default value if setting not found or not numeric
     * @return the setting value as integer or default value
     */
    default Integer getIntegerSetting(String name, String moduleType, Integer defaultValue) {
        return findSetting(name, moduleType)
                .map(NlsSetting::getValueAsInteger)
                .orElse(defaultValue);
    }

    /**
     * Default method to get boolean setting value with fallback
     * 
     * @param name the setting name
     * @param moduleType the module type
     * @param defaultValue the default value if setting not found
     * @return the setting value as boolean or default value
     */
    default Boolean getBooleanSetting(String name, String moduleType, Boolean defaultValue) {
        return findSetting(name, moduleType)
                .map(NlsSetting::getValueAsBoolean)
                .orElse(defaultValue);
    }

    /**
     * Default method to get double setting value with fallback
     * 
     * @param name the setting name
     * @param moduleType the module type
     * @param defaultValue the default value if setting not found or not numeric
     * @return the setting value as double or default value
     */
    default Double getDoubleSetting(String name, String moduleType, Double defaultValue) {
        return findSetting(name, moduleType)
                .map(NlsSetting::getValueAsDouble)
                .orElse(defaultValue);
    }

    /**
     * Default method to check if a setting exists (module-specific or global)
     * 
     * @param name the setting name
     * @param moduleType the module type
     * @return true if setting exists
     */
    default boolean settingExists(String name, String moduleType) {
        return findSetting(name, moduleType).isPresent();
    }
}