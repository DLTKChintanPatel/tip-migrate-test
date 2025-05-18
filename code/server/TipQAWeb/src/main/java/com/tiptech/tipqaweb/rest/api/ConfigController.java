package com.tiptech.tipqaweb.rest.api;

import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Properties;
import java.util.Set;

import jakarta.servlet.ServletContext;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.tiptech.tipqaweb.util.PropertiesUtil;

/**
 * REST controller for configuration-related endpoints
 * Simplified implementation that uses a whitelist approach for security
 */
@RestController
@RequestMapping("/api/config")
public class ConfigController {
    private static final Logger logger = LogManager.getLogger(ConfigController.class);

    // Whitelist of allowed configuration properties to expose to clients
    private static final Set<String> ALLOWED_CONFIG_PROPERTIES = new HashSet<>();
    static {
        // Only expose non-sensitive logging configuration
        ALLOWED_CONFIG_PROPERTIES.add("LOGGING_MIN_LEVEL");
        ALLOWED_CONFIG_PROPERTIES.add("LOGGING_ENABLE_CONSOLE");
        ALLOWED_CONFIG_PROPERTIES.add("LOGGING_ENABLE_SERVER");
        ALLOWED_CONFIG_PROPERTIES.add("LOGGING_BATCH_SIZE");
        ALLOWED_CONFIG_PROPERTIES.add("LOGGING_FLUSH_INTERVAL");
    }

    // Default configuration values
    private static final Map<String, String> DEFAULT_CONFIG = new HashMap<>();
    static {
        DEFAULT_CONFIG.put("LOGGING_MIN_LEVEL", "INFO");
        DEFAULT_CONFIG.put("LOGGING_ENABLE_CONSOLE", "TRUE");
        DEFAULT_CONFIG.put("LOGGING_ENABLE_SERVER", "FALSE");
        DEFAULT_CONFIG.put("LOGGING_BATCH_SIZE", "50");
        DEFAULT_CONFIG.put("LOGGING_FLUSH_INTERVAL", "30000");
    }

    @Autowired
    private ServletContext servletContext;

    /**
     * Get logging configuration from system.properties
     * Uses a whitelist approach to ensure only approved properties are exposed
     * 
     * @return Map of allowed logging configuration properties
     */
    @GetMapping(value = "/logging", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Map<String, String>> getLoggingConfig() {
        Map<String, String> config = new HashMap<>();
        
        try {
            Properties systemProperties = PropertiesUtil.getSystemProperties(servletContext);
            
            // Only add whitelisted properties to the config map
            for (String key : ALLOWED_CONFIG_PROPERTIES) {
                if (systemProperties.containsKey(key)) {
                    config.put(key, systemProperties.getProperty(key));
                } else if (DEFAULT_CONFIG.containsKey(key)) {
                    // Use default value if property not found
                    config.put(key, DEFAULT_CONFIG.get(key));
                }
            }
            
            logger.debug("Returning {} logging configuration properties", config.size());
            return ResponseEntity.ok(config);
            
        } catch (Exception e) {
            logger.error("Error retrieving logging configuration", e);
            // In case of errors, return default configuration
            return ResponseEntity.ok(DEFAULT_CONFIG);
        }
    }
}