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
 * Repository interface for NLS (Natural Language Search) Configuration Settings
 * 
 * Provides data access operations for managing both global and module-specific
 * configuration settings with fallback mechanisms and type-safe value retrieval.
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
@Repository
public interface NlsSettingRepository extends JpaRepository<NlsSetting, Long> {
    
    /**
     * Find a setting by name and module type
     * 
     * @param name the setting name
     * @param moduleType the module type (null for global settings)
     * @return Optional containing the setting if found
     */
    Optional<NlsSetting> findByNameAndModuleType(String name, String moduleType);
    
    /**
     * Find a global setting by name (module type is null)
     * 
     * @param name the setting name
     * @return Optional containing the global setting if found
     */
    Optional<NlsSetting> findByNameAndModuleTypeIsNull(String name);
    
    /**
     * Find all settings for a specific module type
     * 
     * @param moduleType the module type
     * @return List of settings for the module
     */
    List<NlsSetting> findByModuleTypeOrderByNameAsc(String moduleType);
    
    /**
     * Find all global settings (where module type is null)
     * 
     * @return List of global settings
     */
    List<NlsSetting> findByModuleTypeIsNullOrderByNameAsc();
    
    /**
     * Find settings by data type
     * 
     * @param dataType the data type (string, int, decimal, boolean, json)
     * @return List of settings with the specified data type
     */
    List<NlsSetting> findByDataTypeOrderByNameAsc(String dataType);
    
    /**
     * Find encrypted settings
     * 
     * @return List of settings marked as encrypted
     */
    List<NlsSetting> findByIsEncryptedTrueOrderByNameAsc();
    
    /**
     * Find settings modified after a specific date
     * 
     * @param since the date threshold
     * @return List of settings modified after the date
     */
    List<NlsSetting> findByModifiedAtAfterOrderByModifiedAtDesc(LocalDateTime since);
    
    /**
     * Find settings by name pattern (case-insensitive)
     * 
     * @param namePattern the name pattern to search for
     * @return List of settings with names matching the pattern
     */
    @Query("SELECT s FROM NlsSetting s WHERE LOWER(s.name) LIKE LOWER(CONCAT('%', :namePattern, '%')) ORDER BY s.name")
    List<NlsSetting> findByNameContainingIgnoreCase(@Param("namePattern") String namePattern);
    
    /**
     * Find settings by value pattern (case-insensitive, for non-encrypted settings)
     * 
     * @param valuePattern the value pattern to search for
     * @return List of settings with values matching the pattern
     */
    @Query("SELECT s FROM NlsSetting s WHERE s.isEncrypted = false AND LOWER(s.value) LIKE LOWER(CONCAT('%', :valuePattern, '%')) ORDER BY s.name")
    List<NlsSetting> findByValueContainingIgnoreCase(@Param("valuePattern") String valuePattern);
    
    /**
     * Get all distinct module types that have settings
     * 
     * @return List of distinct module types
     */
    @Query("SELECT DISTINCT s.moduleType FROM NlsSetting s WHERE s.moduleType IS NOT NULL ORDER BY s.moduleType")
    List<String> findDistinctModuleTypes();
    
    /**
     * Get settings statistics by module
     * 
     * @return List of objects containing module type and setting count
     */
    @Query("SELECT CASE WHEN s.moduleType IS NULL THEN 'GLOBAL' ELSE s.moduleType END as moduleType, COUNT(s) as settingCount " +
           "FROM NlsSetting s GROUP BY s.moduleType ORDER BY s.moduleType")
    List<Object[]> getSettingsStatistics();
    
    /**
     * Get settings statistics by data type
     * 
     * @return List of objects containing data type and setting count
     */
    @Query("SELECT s.dataType as dataType, COUNT(s) as settingCount FROM NlsSetting s GROUP BY s.dataType ORDER BY s.dataType")
    List<Object[]> getSettingsStatisticsByDataType();
    
    /**
     * Find settings that might need review (very old or potentially unused)
     * 
     * @param before the date threshold
     * @return List of settings not modified since the date
     */
    @Query("SELECT s FROM NlsSetting s WHERE s.modifiedAt < :before ORDER BY s.modifiedAt ASC")
    List<NlsSetting> findSettingsNeedingReview(@Param("before") LocalDateTime before);
    
    /**
     * Find boolean settings with their values
     * 
     * @return List of boolean settings
     */
    @Query("SELECT s FROM NlsSetting s WHERE s.dataType = 'boolean' ORDER BY s.moduleType, s.name")
    List<NlsSetting> findBooleanSettings();
    
    /**
     * Find numeric settings (int and decimal types)
     * 
     * @return List of numeric settings
     */
    @Query("SELECT s FROM NlsSetting s WHERE s.dataType IN ('int', 'decimal') ORDER BY s.moduleType, s.name")
    List<NlsSetting> findNumericSettings();
    
    /**
     * Count settings by module type
     * 
     * @param moduleType the module type (null for global)
     * @return count of settings for the module
     */
    Long countByModuleType(String moduleType);
    
    /**
     * Count global settings
     * 
     * @return count of global settings
     */
    Long countByModuleTypeIsNull();
    
    /**
     * Count encrypted settings
     * 
     * @return count of encrypted settings
     */
    Long countByIsEncryptedTrue();
    
    /**
     * Default method to find a setting with module fallback to global
     * This is the primary method that should be used by services
     * 
     * @param name the setting name
     * @param moduleType the module type (can be null for global-only lookup)
     * @return Optional containing the setting (module-specific first, then global)
     */
    default Optional<NlsSetting> findSetting(String name, String moduleType) {
        if (moduleType != null) {
            // Try module-specific first
            Optional<NlsSetting> moduleSetting = findByNameAndModuleType(name, moduleType);
            if (moduleSetting.isPresent()) {
                return moduleSetting;
            }
        }
        // Fall back to global setting
        return findByNameAndModuleTypeIsNull(name);
    }
    
    /**
     * Get string value with fallback
     * 
     * @param name the setting name
     * @param moduleType the module type
     * @param defaultValue the default value if setting not found
     * @return the setting value or default
     */
    default String getStringValue(String name, String moduleType, String defaultValue) {
        return findSetting(name, moduleType)
                .map(NlsSetting::getValue)
                .orElse(defaultValue);
    }
    
    /**
     * Get integer value with fallback
     * 
     * @param name the setting name
     * @param moduleType the module type
     * @param defaultValue the default value if setting not found or conversion fails
     * @return the setting value as integer or default
     */
    default Integer getIntegerValue(String name, String moduleType, Integer defaultValue) {
        return findSetting(name, moduleType)
                .map(NlsSetting::getValueAsInteger)
                .orElse(defaultValue);
    }
    
    /**
     * Get boolean value with fallback
     * 
     * @param name the setting name
     * @param moduleType the module type
     * @param defaultValue the default value if setting not found
     * @return the setting value as boolean or default
     */
    default Boolean getBooleanValue(String name, String moduleType, Boolean defaultValue) {
        return findSetting(name, moduleType)
                .map(NlsSetting::getValueAsBoolean)
                .orElse(defaultValue);
    }
    
    /**
     * Get double value with fallback
     * 
     * @param name the setting name
     * @param moduleType the module type
     * @param defaultValue the default value if setting not found or conversion fails
     * @return the setting value as double or default
     */
    default Double getDoubleValue(String name, String moduleType, Double defaultValue) {
        return findSetting(name, moduleType)
                .map(NlsSetting::getValueAsDouble)
                .orElse(defaultValue);
    }
    
    /**
     * Check if a setting exists (either module-specific or global)
     * 
     * @param name the setting name
     * @param moduleType the module type
     * @return true if the setting exists
     */
    default boolean settingExists(String name, String moduleType) {
        return findSetting(name, moduleType).isPresent();
    }
    
    /**
     * Check if a module has any specific settings
     * 
     * @param moduleType the module type
     * @return true if the module has any settings
     */
    default boolean moduleHasSettings(String moduleType) {
        return countByModuleType(moduleType) > 0;
    }
    
    /**
     * Get all settings for a module including global fallbacks for common settings
     * 
     * @param moduleType the module type
     * @return List combining module-specific and relevant global settings
     */
    default List<NlsSetting> getAllEffectiveSettingsForModule(String moduleType) {
        List<NlsSetting> moduleSettings = findByModuleTypeOrderByNameAsc(moduleType);
        List<NlsSetting> globalSettings = findByModuleTypeIsNullOrderByNameAsc();
        
        // Note: This is a simplified version. In a real implementation,
        // you might want to filter out global settings that are overridden
        // by module-specific ones
        moduleSettings.addAll(globalSettings);
        return moduleSettings;
    }
}