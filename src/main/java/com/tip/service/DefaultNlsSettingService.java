package com.tip.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

/**
 * Default implementation of NlsSettingService that provides fallback values.
 * This is a temporary implementation until the full NLS service layer is available.
 * 
 * In production, this should be replaced by an implementation that uses NlsSettingRepository
 * to read dynamic settings from the database.
 */
@Service
public class DefaultNlsSettingService implements NlsSettingService {
    
    private static final Logger log = LoggerFactory.getLogger(DefaultNlsSettingService.class);
    
    // Default settings - these would come from database in production
    private final Map<String, String> defaultSettings = new HashMap<>();
    
    public DefaultNlsSettingService() {
        // Initialize default AI settings
        defaultSettings.put("ai.max_tokens", "1000");
        defaultSettings.put("ai.temperature", "0.7");
        defaultSettings.put("ai.top_p", "0.95");
        defaultSettings.put("ai.frequency_penalty", "0.0");
        defaultSettings.put("ai.presence_penalty", "0.0");
        defaultSettings.put("ai.cache_enabled", "true");
        defaultSettings.put("ai.cache_ttl_hours", "24");
        defaultSettings.put("ai.max_query_length", "500");
        
        log.info("DefaultNlsSettingService initialized with {} default settings", defaultSettings.size());
    }
    
    @Override
    public Integer getIntSetting(String name, Integer defaultValue) {
        return getIntSetting(name, null, defaultValue);
    }
    
    @Override
    public Double getDoubleSetting(String name, Double defaultValue) {
        return getDoubleSetting(name, null, defaultValue);
    }
    
    @Override
    public String getStringSetting(String name, String defaultValue) {
        return getStringSetting(name, null, defaultValue);
    }
    
    @Override
    public Boolean getBooleanSetting(String name, Boolean defaultValue) {
        return getBooleanSetting(name, null, defaultValue);
    }
    
    @Override
    public Integer getIntSetting(String name, String moduleType, Integer defaultValue) {
        try {
            String value = getSettingValue(name, moduleType);
            if (value != null) {
                return Integer.parseInt(value);
            }
        } catch (NumberFormatException e) {
            log.warn("Invalid integer setting value for {}: {}", name, e.getMessage());
        }
        
        log.debug("Using default value for integer setting {}: {}", name, defaultValue);
        return defaultValue;
    }
    
    @Override
    public Double getDoubleSetting(String name, String moduleType, Double defaultValue) {
        try {
            String value = getSettingValue(name, moduleType);
            if (value != null) {
                return Double.parseDouble(value);
            }
        } catch (NumberFormatException e) {
            log.warn("Invalid double setting value for {}: {}", name, e.getMessage());
        }
        
        log.debug("Using default value for double setting {}: {}", name, defaultValue);
        return defaultValue;
    }
    
    @Override
    public String getStringSetting(String name, String moduleType, String defaultValue) {
        String value = getSettingValue(name, moduleType);
        if (value != null) {
            return value;
        }
        
        log.debug("Using default value for string setting {}: {}", name, defaultValue);
        return defaultValue;
    }
    
    @Override
    public Boolean getBooleanSetting(String name, String moduleType, Boolean defaultValue) {
        String value = getSettingValue(name, moduleType);
        if (value != null) {
            return Boolean.parseBoolean(value);
        }
        
        log.debug("Using default value for boolean setting {}: {}", name, defaultValue);
        return defaultValue;
    }
    
    /**
     * Get setting value with module-specific fallback logic
     * This is a simplified implementation - in production, this would query the database
     */
    private String getSettingValue(String name, String moduleType) {
        // TODO: In production, implement this logic:
        // 1. Try to find module-specific setting (name + moduleType)
        // 2. Fall back to global setting (name + null moduleType)
        // 3. Return null if not found
        
        // For now, just return the default setting if available
        String value = defaultSettings.get(name);
        
        if (value != null) {
            log.debug("Found setting {}: {}", name, value);
        } else {
            log.debug("Setting {} not found", name);
        }
        
        return value;
    }
    
    /**
     * Add a default setting (for testing or initialization)
     */
    public void addDefaultSetting(String name, String value) {
        defaultSettings.put(name, value);
        log.debug("Added default setting {}: {}", name, value);
    }
    
    /**
     * Get all default settings (for debugging)
     */
    public Map<String, String> getAllDefaultSettings() {
        return new HashMap<>(defaultSettings);
    }
}