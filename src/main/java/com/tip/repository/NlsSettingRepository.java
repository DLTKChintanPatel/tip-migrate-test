package com.tip.repository;

import com.tip.entity.NlsSetting;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository interface for NlsSetting entity
 * Provides CRUD operations and custom queries for configuration settings
 */
@Repository
public interface NlsSettingRepository extends JpaRepository<NlsSetting, Long> {

    /**
     * Find setting by name and module type
     * @param name the setting name
     * @param moduleType the module type (null for global settings)
     * @return Optional containing the setting if found
     */
    Optional<NlsSetting> findByNameAndModuleType(String name, String moduleType);

    /**
     * Find global setting by name (moduleType is null)
     * @param name the setting name
     * @return Optional containing the global setting if found
     */
    @Query("SELECT s FROM NlsSetting s WHERE s.name = :name AND s.moduleType IS NULL")
    Optional<NlsSetting> findGlobalSetting(@Param("name") String name);

    /**
     * Find module-specific setting by name and module type
     * @param name the setting name
     * @param moduleType the module type
     * @return Optional containing the module setting if found
     */
    @Query("SELECT s FROM NlsSetting s WHERE s.name = :name AND s.moduleType = :moduleType")
    Optional<NlsSetting> findModuleSetting(@Param("name") String name, @Param("moduleType") String moduleType);

    /**
     * Find setting with module fallback logic
     * First tries to find module-specific setting, then falls back to global setting
     * @param name the setting name
     * @param moduleType the module type
     * @return Optional containing the best matching setting
     */
    @Query("SELECT s FROM NlsSetting s WHERE s.name = :name " +
           "AND (s.moduleType = :moduleType OR s.moduleType IS NULL) " +
           "ORDER BY CASE WHEN s.moduleType = :moduleType THEN 0 ELSE 1 END")
    Optional<NlsSetting> findSettingWithFallback(@Param("name") String name, @Param("moduleType") String moduleType);

    /**
     * Find all global settings (moduleType is null)
     * @return List of global settings
     */
    @Query("SELECT s FROM NlsSetting s WHERE s.moduleType IS NULL ORDER BY s.name")
    List<NlsSetting> findAllGlobalSettings();

    /**
     * Find all settings for a specific module type
     * @param moduleType the module type
     * @return List of module-specific settings
     */
    List<NlsSetting> findByModuleTypeOrderByName(String moduleType);

    /**
     * Find all settings for a module (including global settings)
     * @param moduleType the module type
     * @return List of all applicable settings for the module
     */
    @Query("SELECT s FROM NlsSetting s WHERE s.moduleType IS NULL OR s.moduleType = :moduleType " +
           "ORDER BY s.moduleType NULLS FIRST, s.name")
    List<NlsSetting> findAllSettingsForModule(@Param("moduleType") String moduleType);

    /**
     * Find settings by name pattern (case-insensitive)
     * @param namePattern the name pattern to search for
     * @return List of settings matching the pattern
     */
    @Query("SELECT s FROM NlsSetting s WHERE LOWER(s.name) LIKE LOWER(CONCAT('%', :namePattern, '%')) " +
           "ORDER BY s.moduleType NULLS FIRST, s.name")
    List<NlsSetting> findByNameContainingIgnoreCase(@Param("namePattern") String namePattern);

    /**
     * Find settings modified by a specific user
     * @param modifiedBy the user ID who modified the settings
     * @return List of settings modified by the user
     */
    List<NlsSetting> findByModifiedByOrderByModifiedAtDesc(Long modifiedBy);

    /**
     * Check if a setting exists by name and module type
     * @param name the setting name
     * @param moduleType the module type
     * @return true if the setting exists
     */
    boolean existsByNameAndModuleType(String name, String moduleType);

    /**
     * Count settings by module type
     * @param moduleType the module type (null for global settings count)
     * @return count of settings for the module type
     */
    long countByModuleType(String moduleType);

    /**
     * Get all unique module types that have settings
     * @return List of module types with settings
     */
    @Query("SELECT DISTINCT s.moduleType FROM NlsSetting s WHERE s.moduleType IS NOT NULL ORDER BY s.moduleType")
    List<String> findDistinctModuleTypes();

    /**
     * Find settings that need validation (specific patterns)
     * @return List of settings that should be validated
     */
    @Query("SELECT s FROM NlsSetting s WHERE s.name LIKE '%.enabled' OR s.name LIKE '%.timeout%' " +
           "OR s.name LIKE '%.limit%' OR s.name LIKE '%.max%' OR s.name LIKE '%.min%' " +
           "ORDER BY s.moduleType NULLS FIRST, s.name")
    List<NlsSetting> findSettingsRequiringValidation();

    /**
     * Get configuration summary by module
     * @return List of arrays containing [moduleType, settingCount]
     */
    @Query("SELECT COALESCE(s.moduleType, 'GLOBAL'), COUNT(s) FROM NlsSetting s " +
           "GROUP BY s.moduleType ORDER BY s.moduleType NULLS FIRST")
    List<Object[]> getConfigurationSummaryByModule();

    /**
     * Find recently modified settings
     * @param limit maximum number of results
     * @return List of recently modified settings
     */
    @Query(value = "SELECT TOP :limit s FROM NlsSetting s ORDER BY s.modifiedAt DESC", nativeQuery = false)
    List<NlsSetting> findRecentlyModifiedSettings(@Param("limit") int limit);

    /**
     * Find settings with specific value
     * @param value the value to search for
     * @return List of settings with the specified value
     */
    List<NlsSetting> findByValueOrderByModuleTypeAscNameAsc(String value);

    /**
     * Bulk update setting value by name pattern and module type
     * @param namePattern the name pattern
     * @param moduleType the module type (null for global)
     * @param newValue the new value
     * @param modifiedBy the user making the change
     * @return number of updated settings
     */
    @Query("UPDATE NlsSetting s SET s.value = :newValue, s.modifiedBy = :modifiedBy, s.modifiedAt = CURRENT_TIMESTAMP " +
           "WHERE LOWER(s.name) LIKE LOWER(CONCAT('%', :namePattern, '%')) " +
           "AND (:moduleType IS NULL AND s.moduleType IS NULL OR s.moduleType = :moduleType)")
    int bulkUpdateSettingsByPattern(@Param("namePattern") String namePattern,
                                   @Param("moduleType") String moduleType,
                                   @Param("newValue") String newValue,
                                   @Param("modifiedBy") Long modifiedBy);
}