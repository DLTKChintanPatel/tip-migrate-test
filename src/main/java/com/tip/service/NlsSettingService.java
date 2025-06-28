package com.tip.service;

/**
 * Service interface for accessing NLS settings from the database.
 * This will be implemented by the actual NLS service layer that has access to NlsSettingRepository.
 * 
 * This interface allows the AiService to access dynamic configuration settings
 * while maintaining loose coupling with the persistence layer.
 */
public interface NlsSettingService {
    
    /**
     * Get an integer setting value
     * @param name Setting name
     * @param defaultValue Default value if setting not found
     * @return Setting value or default
     */
    Integer getIntSetting(String name, Integer defaultValue);
    
    /**
     * Get a double setting value
     * @param name Setting name
     * @param defaultValue Default value if setting not found
     * @return Setting value or default
     */
    Double getDoubleSetting(String name, Double defaultValue);
    
    /**
     * Get a string setting value
     * @param name Setting name
     * @param defaultValue Default value if setting not found
     * @return Setting value or default
     */
    String getStringSetting(String name, String defaultValue);
    
    /**
     * Get a boolean setting value
     * @param name Setting name
     * @param defaultValue Default value if setting not found
     * @return Setting value or default
     */
    Boolean getBooleanSetting(String name, Boolean defaultValue);
    
    /**
     * Get a module-specific integer setting with fallback to global
     * @param name Setting name
     * @param moduleType Module type (e.g., "NC", "IP")
     * @param defaultValue Default value if setting not found
     * @return Setting value or default
     */
    Integer getIntSetting(String name, String moduleType, Integer defaultValue);
    
    /**
     * Get a module-specific double setting with fallback to global
     * @param name Setting name
     * @param moduleType Module type (e.g., "NC", "IP")
     * @param defaultValue Default value if setting not found
     * @return Setting value or default
     */
    Double getDoubleSetting(String name, String moduleType, Double defaultValue);
    
    /**
     * Get a module-specific string setting with fallback to global
     * @param name Setting name
     * @param moduleType Module type (e.g., "NC", "IP")
     * @param defaultValue Default value if setting not found
     * @return Setting value or default
     */
    String getStringSetting(String name, String moduleType, String defaultValue);
    
    /**
     * Get a module-specific boolean setting with fallback to global
     * @param name Setting name
     * @param moduleType Module type (e.g., "NC", "IP")
     * @param defaultValue Default value if setting not found
     * @return Setting value or default
     */
    Boolean getBooleanSetting(String name, String moduleType, Boolean defaultValue);
}