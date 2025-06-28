package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SmartSearchSettings;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.Query;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Data Access Object for Smart Search Settings
 * Following TIP's established DAO patterns
 * 
 * @author Agent 3 - Server-Side Reorganizer
 * @version 1.0.0
 */
@Repository
@Transactional
public class SmartSearchSettingsDAO {

    private static final Logger logger = LoggerFactory.getLogger(SmartSearchSettingsDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    /**
     * Save or update a settings record
     * 
     * @param settings The settings record to save
     * @return The saved settings record
     */
    public SmartSearchSettings save(SmartSearchSettings settings) {
        logger.debug("Saving smart search setting: {} for module: {}", 
                    settings.getName(), settings.getModuleType());
        
        try {
            Session session = sessionFactory.getCurrentSession();
            session.saveOrUpdate(settings);
            return settings;
        } catch (Exception e) {
            logger.error("Error saving smart search setting", e);
            throw e;
        }
    }

    /**
     * Find a setting by ID
     * 
     * @param settingId The setting ID
     * @return The setting record or null if not found
     */
    @Transactional(readOnly = true)
    public SmartSearchSettings findById(Long settingId) {
        logger.debug("Finding smart search setting by ID: {}", settingId);
        
        try {
            Session session = sessionFactory.getCurrentSession();
            return session.get(SmartSearchSettings.class, settingId);
        } catch (Exception e) {
            logger.error("Error finding smart search setting by ID: {}", settingId, e);
            return null;
        }
    }

    /**
     * Find a setting by name and module type
     * 
     * @param name The setting name
     * @param moduleType The module type (null for global settings)
     * @return The setting record or null if not found
     */
    @Transactional(readOnly = true)
    public SmartSearchSettings findByNameAndModule(String name, String moduleType) {
        logger.debug("Finding setting by name: {} and module: {}", name, moduleType);
        
        try {
            Session session = sessionFactory.getCurrentSession();
            
            String hql = "FROM SmartSearchSettings WHERE name = :name AND " +
                        (moduleType == null ? "moduleType IS NULL" : "moduleType = :moduleType");
            
            Query<SmartSearchSettings> query = session.createQuery(hql, SmartSearchSettings.class);
            query.setParameter("name", name);
            
            if (moduleType != null) {
                query.setParameter("moduleType", moduleType);
            }
            
            List<SmartSearchSettings> results = query.getResultList();
            SmartSearchSettings setting = results.isEmpty() ? null : results.get(0);
            
            if (setting != null) {
                logger.debug("Found setting: {} = {}", name, setting.getValue());
            } else {
                logger.debug("Setting not found: {} for module: {}", name, moduleType);
            }
            
            return setting;
            
        } catch (Exception e) {
            logger.error("Error finding setting by name and module", e);
            return null;
        }
    }

    /**
     * Get a setting value with fallback to global setting
     * 
     * @param name The setting name
     * @param moduleType The module type
     * @param defaultValue Default value if setting not found
     * @return The setting value
     */
    @Transactional(readOnly = true)
    public String getSettingValue(String name, String moduleType, String defaultValue) {
        logger.debug("Getting setting value: {} for module: {}", name, moduleType);
        
        try {
            // First try module-specific setting
            SmartSearchSettings setting = findByNameAndModule(name, moduleType);
            
            // If not found and moduleType is not null, try global setting
            if (setting == null && moduleType != null) {
                setting = findByNameAndModule(name, null);
            }
            
            String value = setting != null ? setting.getValue() : defaultValue;
            logger.debug("Setting value for {}: {}", name, value);
            return value;
            
        } catch (Exception e) {
            logger.error("Error getting setting value", e);
            return defaultValue;
        }
    }

    /**
     * Get all settings for a module
     * 
     * @param moduleType The module type (null for global settings)
     * @return List of settings for the module
     */
    @Transactional(readOnly = true)
    public List<SmartSearchSettings> getModuleSettings(String moduleType) {
        logger.debug("Getting all settings for module: {}", moduleType);
        
        try {
            Session session = sessionFactory.getCurrentSession();
            
            String hql = "FROM SmartSearchSettings WHERE " +
                        (moduleType == null ? "moduleType IS NULL" : "moduleType = :moduleType") +
                        " ORDER BY name";
            
            Query<SmartSearchSettings> query = session.createQuery(hql, SmartSearchSettings.class);
            
            if (moduleType != null) {
                query.setParameter("moduleType", moduleType);
            }
            
            List<SmartSearchSettings> results = query.getResultList();
            logger.debug("Found {} settings for module: {}", results.size(), moduleType);
            return results;
            
        } catch (Exception e) {
            logger.error("Error getting module settings", e);
            return new java.util.ArrayList<>();
        }
    }

    /**
     * Get all global settings
     * 
     * @return List of global settings
     */
    @Transactional(readOnly = true)
    public List<SmartSearchSettings> getGlobalSettings() {
        return getModuleSettings(null);
    }

    /**
     * Update a setting value
     * 
     * @param name The setting name
     * @param moduleType The module type (null for global)
     * @param value The new value
     * @param modifiedBy User ID who modified the setting
     * @return true if updated, false if setting not found
     */
    public boolean updateSetting(String name, String moduleType, String value, Long modifiedBy) {
        logger.debug("Updating setting: {} = {} for module: {}", name, value, moduleType);
        
        try {
            SmartSearchSettings setting = findByNameAndModule(name, moduleType);
            
            if (setting != null) {
                setting.setValue(value);
                setting.setModifiedBy(modifiedBy);
                setting.setModifiedAt(new java.util.Date());
                save(setting);
                logger.debug("Updated setting: {}", name);
                return true;
            } else {
                logger.warn("Setting not found for update: {} module: {}", name, moduleType);
                return false;
            }
            
        } catch (Exception e) {
            logger.error("Error updating setting", e);
            return false;
        }
    }

    /**
     * Create or update a setting
     * 
     * @param name The setting name
     * @param value The setting value
     * @param moduleType The module type (null for global)
     * @param description The setting description
     * @param modifiedBy User ID who created/modified the setting
     * @return The setting record
     */
    public SmartSearchSettings createOrUpdateSetting(String name, String value, String moduleType, 
                                                    String description, Long modifiedBy) {
        logger.debug("Creating or updating setting: {} for module: {}", name, moduleType);
        
        try {
            SmartSearchSettings setting = findByNameAndModule(name, moduleType);
            
            if (setting == null) {
                // Create new setting
                setting = new SmartSearchSettings(name, value, moduleType, description);
                setting.setModifiedBy(modifiedBy);
                logger.debug("Creating new setting: {}", name);
            } else {
                // Update existing setting
                setting.setValue(value);
                if (description != null) {
                    setting.setDescription(description);
                }
                setting.setModifiedBy(modifiedBy);
                setting.setModifiedAt(new java.util.Date());
                logger.debug("Updating existing setting: {}", name);
            }
            
            return save(setting);
            
        } catch (Exception e) {
            logger.error("Error creating or updating setting", e);
            throw e;
        }
    }

    /**
     * Delete a setting
     * 
     * @param name The setting name
     * @param moduleType The module type (null for global)
     * @return true if deleted, false if setting not found
     */
    public boolean deleteSetting(String name, String moduleType) {
        logger.debug("Deleting setting: {} for module: {}", name, moduleType);
        
        try {
            Session session = sessionFactory.getCurrentSession();
            
            String hql = "DELETE FROM SmartSearchSettings WHERE name = :name AND " +
                        (moduleType == null ? "moduleType IS NULL" : "moduleType = :moduleType");
            
            Query query = session.createQuery(hql);
            query.setParameter("name", name);
            
            if (moduleType != null) {
                query.setParameter("moduleType", moduleType);
            }
            
            int deletedCount = query.executeUpdate();
            boolean deleted = deletedCount > 0;
            
            if (deleted) {
                logger.debug("Deleted setting: {}", name);
            } else {
                logger.warn("Setting not found for deletion: {} module: {}", name, moduleType);
            }
            
            return deleted;
            
        } catch (Exception e) {
            logger.error("Error deleting setting", e);
            return false;
        }
    }

    /**
     * Get settings as a Map for easy lookup
     * 
     * @param moduleType The module type (null for global settings)
     * @return Map of setting name to value
     */
    @Transactional(readOnly = true)
    public java.util.Map<String, String> getSettingsMap(String moduleType) {
        logger.debug("Getting settings map for module: {}", moduleType);
        
        try {
            List<SmartSearchSettings> settings = getModuleSettings(moduleType);
            
            java.util.Map<String, String> settingsMap = new java.util.HashMap<>();
            for (SmartSearchSettings setting : settings) {
                settingsMap.put(setting.getName(), setting.getValue());
            }
            
            logger.debug("Loaded {} settings for module: {}", settingsMap.size(), moduleType);
            return settingsMap;
            
        } catch (Exception e) {
            logger.error("Error getting settings map", e);
            return new java.util.HashMap<>();
        }
    }

    /**
     * Initialize default settings if they don't exist
     * 
     * @param modifiedBy User ID for audit trail
     */
    public void initializeDefaultSettings(Long modifiedBy) {
        logger.info("Initializing default smart search settings");
        
        try {
            // Global settings
            createOrUpdateSetting("ai.max_tokens", "1000", null, 
                                "Maximum tokens for AI responses", modifiedBy);
            createOrUpdateSetting("ai.temperature", "0.7", null, 
                                "AI response temperature setting (0.0-1.0)", modifiedBy);
            createOrUpdateSetting("ai.timeout_seconds", "30", null, 
                                "Timeout for AI service calls in seconds", modifiedBy);
            createOrUpdateSetting("cache.enabled", "true", null, 
                                "Enable query result caching", modifiedBy);
            createOrUpdateSetting("cache.ttl_hours", "24", null, 
                                "Cache time-to-live in hours", modifiedBy);
            createOrUpdateSetting("security.max_query_length", "500", null, 
                                "Maximum natural language query length", modifiedBy);
            createOrUpdateSetting("security.enabled", "true", null, 
                                "Enable security validation for AI responses", modifiedBy);
            createOrUpdateSetting("audit.enabled", "true", null, 
                                "Enable audit logging for all NLS operations", modifiedBy);
            
            logger.info("Default settings initialized successfully");
            
        } catch (Exception e) {
            logger.error("Error initializing default settings", e);
        }
    }
}