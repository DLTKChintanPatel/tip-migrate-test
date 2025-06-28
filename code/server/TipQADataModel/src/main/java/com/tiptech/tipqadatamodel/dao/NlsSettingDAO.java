// LINT_TAG B0977963F240C51F313946E58225A6A1F252D448D32ACB1F0B103C256E634EA4
/*
 * Natural Language Search (NLS) Settings Data Access Object
 * 
 * Handles database operations for NLS configuration settings.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.NlsSetting;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.query.Query;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * DAO for managing NLS configuration settings.
 * Provides methods for retrieving settings with fallback from module-specific to global.
 * 
 * @author Agent 4 - REST API Agent
 */
@Repository(value = "NlsSettingDAO")
@Transactional
public class NlsSettingDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(NlsSettingDAO.class);
    
    /**
     * Finds a setting with module fallback to global.
     * First tries to find a module-specific setting, then falls back to global setting.
     * 
     * @param name The setting name
     * @param moduleType The module type (can be null for global lookup only)
     * @return The setting value, or null if not found
     */
    public NlsSetting findSetting(String name, String moduleType) {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            
            // First try module-specific setting if moduleType is provided
            if (moduleType != null) {
                String hql = "FROM NlsSetting s WHERE s.name = :name AND s.moduleType = :moduleType";
                Query<NlsSetting> query = session.createQuery(hql, NlsSetting.class);
                query.setParameter("name", name);
                query.setParameter("moduleType", moduleType);
                
                List<NlsSetting> results = query.getResultList();
                if (!results.isEmpty()) {
                    return results.get(0);
                }
            }
            
            // Fall back to global setting
            String hql = "FROM NlsSetting s WHERE s.name = :name AND s.moduleType IS NULL";
            Query<NlsSetting> query = session.createQuery(hql, NlsSetting.class);
            query.setParameter("name", name);
            
            List<NlsSetting> results = query.getResultList();
            return results.isEmpty() ? null : results.get(0);
            
        } catch (Exception e) {
            logger.error("Error finding setting {} for module {}: {}", name, moduleType, e.getMessage(), e);
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }
    
    /**
     * Finds a setting by name and module type (exact match).
     * 
     * @param name The setting name
     * @param moduleType The module type (null for global settings)
     * @return The setting, or null if not found
     */
    public NlsSetting findByNameAndModuleType(String name, String moduleType) {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            
            String hql;
            if (moduleType == null) {
                hql = "FROM NlsSetting s WHERE s.name = :name AND s.moduleType IS NULL";
            } else {
                hql = "FROM NlsSetting s WHERE s.name = :name AND s.moduleType = :moduleType";
            }
            
            Query<NlsSetting> query = session.createQuery(hql, NlsSetting.class);
            query.setParameter("name", name);
            if (moduleType != null) {
                query.setParameter("moduleType", moduleType);
            }
            
            List<NlsSetting> results = query.getResultList();
            return results.isEmpty() ? null : results.get(0);
            
        } catch (Exception e) {
            logger.error("Error finding setting by name {} and module {}: {}", name, moduleType, e.getMessage(), e);
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }
    
    /**
     * Finds all global settings (module_type IS NULL).
     * 
     * @return List of global settings
     */
    public List<NlsSetting> findGlobalSettings() {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            
            String hql = "FROM NlsSetting s WHERE s.moduleType IS NULL ORDER BY s.name";
            Query<NlsSetting> query = session.createQuery(hql, NlsSetting.class);
            
            return query.getResultList();
            
        } catch (Exception e) {
            logger.error("Error finding global settings: {}", e.getMessage(), e);
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }
    
    /**
     * Finds all settings for a specific module.
     * 
     * @param moduleType The module type
     * @return List of module-specific settings
     */
    public List<NlsSetting> findByModuleType(String moduleType) {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            
            String hql = "FROM NlsSetting s WHERE s.moduleType = :moduleType ORDER BY s.name";
            Query<NlsSetting> query = session.createQuery(hql, NlsSetting.class);
            query.setParameter("moduleType", moduleType);
            
            return query.getResultList();
            
        } catch (Exception e) {
            logger.error("Error finding settings for module {}: {}", moduleType, e.getMessage(), e);
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }
    
    /**
     * Gets all settings (global and module-specific).
     * 
     * @return List of all settings
     */
    public List<NlsSetting> findAllSettings() {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            
            String hql = "FROM NlsSetting s ORDER BY s.moduleType, s.name";
            Query<NlsSetting> query = session.createQuery(hql, NlsSetting.class);
            
            return query.getResultList();
            
        } catch (Exception e) {
            logger.error("Error finding all settings: {}", e.getMessage(), e);
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }
    
    /**
     * Saves a new setting or updates an existing one.
     * 
     * @param setting The setting to save
     * @return The saved setting with generated ID
     */
    public NlsSetting saveSetting(NlsSetting setting) {
        try {
            logger.info("Saving NLS setting: {} for module: {}", setting.getName(), setting.getModuleType());
            saveOrUpdate(setting);
            return setting;
        } catch (Exception e) {
            logger.error("Error saving NLS setting: {}", e.getMessage(), e);
            throw e;
        }
    }
    
    /**
     * Finds a setting by its ID.
     * 
     * @param settingId The setting ID
     * @return The setting, or null if not found
     */
    public NlsSetting findById(Long settingId) {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            return session.get(NlsSetting.class, settingId);
        } catch (Exception e) {
            logger.error("Error finding setting by ID {}: {}", settingId, e.getMessage(), e);
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }
    
    /**
     * Deletes a setting by ID.
     * 
     * @param settingId The setting ID to delete
     * @return true if deleted, false if not found
     */
    public boolean deleteSetting(Long settingId) {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            session.beginTransaction();
            
            NlsSetting setting = session.get(NlsSetting.class, settingId);
            if (setting != null) {
                session.delete(setting);
                session.getTransaction().commit();
                logger.info("Deleted NLS setting with ID: {}", settingId);
                return true;
            } else {
                session.getTransaction().rollback();
                return false;
            }
            
        } catch (Exception e) {
            logger.error("Error deleting setting with ID {}: {}", settingId, e.getMessage(), e);
            if (session != null && session.getTransaction() != null) {
                session.getTransaction().rollback();
            }
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }
    
    /**
     * Helper method to get a setting value as String with default fallback.
     * 
     * @param name The setting name
     * @param moduleType The module type (can be null)
     * @param defaultValue Default value if setting not found
     * @return The setting value or default
     */
    public String getStringValue(String name, String moduleType, String defaultValue) {
        try {
            NlsSetting setting = findSetting(name, moduleType);
            return setting != null ? setting.getValue() : defaultValue;
        } catch (Exception e) {
            logger.warn("Error getting string value for setting {}, returning default: {}", name, defaultValue);
            return defaultValue;
        }
    }
    
    /**
     * Helper method to get a setting value as Integer with default fallback.
     * 
     * @param name The setting name
     * @param moduleType The module type (can be null)
     * @param defaultValue Default value if setting not found
     * @return The setting value as Integer or default
     */
    public Integer getIntValue(String name, String moduleType, Integer defaultValue) {
        try {
            NlsSetting setting = findSetting(name, moduleType);
            if (setting != null) {
                return Integer.parseInt(setting.getValue());
            }
            return defaultValue;
        } catch (Exception e) {
            logger.warn("Error getting int value for setting {}, returning default: {}", name, defaultValue);
            return defaultValue;
        }
    }
    
    /**
     * Helper method to get a setting value as Double with default fallback.
     * 
     * @param name The setting name
     * @param moduleType The module type (can be null)
     * @param defaultValue Default value if setting not found
     * @return The setting value as Double or default
     */
    public Double getDoubleValue(String name, String moduleType, Double defaultValue) {
        try {
            NlsSetting setting = findSetting(name, moduleType);
            if (setting != null) {
                return Double.parseDouble(setting.getValue());
            }
            return defaultValue;
        } catch (Exception e) {
            logger.warn("Error getting double value for setting {}, returning default: {}", name, defaultValue);
            return defaultValue;
        }
    }
    
    /**
     * Helper method to get a setting value as Boolean with default fallback.
     * 
     * @param name The setting name
     * @param moduleType The module type (can be null)
     * @param defaultValue Default value if setting not found
     * @return The setting value as Boolean or default
     */
    public Boolean getBooleanValue(String name, String moduleType, Boolean defaultValue) {
        try {
            NlsSetting setting = findSetting(name, moduleType);
            if (setting != null) {
                return Boolean.parseBoolean(setting.getValue());
            }
            return defaultValue;
        } catch (Exception e) {
            logger.warn("Error getting boolean value for setting {}, returning default: {}", name, defaultValue);
            return defaultValue;
        }
    }
}