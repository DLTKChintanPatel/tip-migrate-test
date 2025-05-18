package com.tiptech.tipqaweb.util;

import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.Properties;

import jakarta.servlet.ServletContext;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Utility class for loading properties from various sources
 */
public class PropertiesUtil {
    private static final Logger logger = LoggerFactory.getLogger(PropertiesUtil.class);
    
    private static final String SYSTEM_PROPERTIES_PATH = "/WEB-INF/system.properties";
    
    /**
     * Get system properties from the standard location
     * 
     * @param servletContext The servlet context
     * @return The loaded properties
     * @throws IOException If there is an error loading the properties
     */
    public static Properties getSystemProperties(ServletContext servletContext) throws IOException {
        Properties properties = new Properties();
        
        String realPath = servletContext.getRealPath(SYSTEM_PROPERTIES_PATH);
        if (realPath != null) {
            File file = new File(realPath);
            if (file.exists()) {
                try (InputStream is = new FileInputStream(file)) {
                    properties.load(is);
                    logger.debug("Loaded {} properties from {}", properties.size(), realPath);
                }
            } else {
                logger.warn("System properties file not found at {}", realPath);
            }
        } else {
            logger.warn("Could not resolve real path for {}", SYSTEM_PROPERTIES_PATH);
        }
        
        return properties;
    }
}