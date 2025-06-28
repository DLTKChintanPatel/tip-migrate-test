// LINT_TAG B0977963F240C51F313946E58225A6A1F252D448D32ACB1F0B103C256E634EA4
/*
 * Natural Language Search (NLS) Prompt Data Access Object
 * 
 * Handles database operations for NLS system prompts.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.NlsPrompt;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.query.Query;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * DAO for managing NLS system prompts.
 * Provides methods to retrieve and manage AI system prompts for different modules.
 * 
 * @author Agent 4 - REST API Agent
 */
@Repository(value = "NlsPromptDAO")
@Transactional
public class NlsPromptDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(NlsPromptDAO.class);
    
    /**
     * Finds the active prompt for a specific module type.
     * Returns the most recently created active prompt if multiple exist.
     * 
     * @param moduleType The module type (e.g., "NC", "IP", "DM")
     * @return The active prompt for the module, or null if none found
     */
    public NlsPrompt findActivePromptByModule(String moduleType) {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            
            String hql = "FROM NlsPrompt p WHERE p.moduleType = :moduleType AND p.isActive = true " +
                        "ORDER BY p.createdAt DESC";
            
            Query<NlsPrompt> query = session.createQuery(hql, NlsPrompt.class);
            query.setParameter("moduleType", moduleType);
            query.setMaxResults(1);
            
            List<NlsPrompt> results = query.getResultList();
            return results.isEmpty() ? null : results.get(0);
            
        } catch (Exception e) {
            logger.error("Error finding active prompt for module {}: {}", moduleType, e.getMessage(), e);
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }
    
    /**
     * Finds all active prompts for a specific module type.
     * 
     * @param moduleType The module type
     * @return List of active prompts for the module
     */
    public List<NlsPrompt> findActivePromptsByModule(String moduleType) {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            
            String hql = "FROM NlsPrompt p WHERE p.moduleType = :moduleType AND p.isActive = true " +
                        "ORDER BY p.createdAt DESC";
            
            Query<NlsPrompt> query = session.createQuery(hql, NlsPrompt.class);
            query.setParameter("moduleType", moduleType);
            
            return query.getResultList();
            
        } catch (Exception e) {
            logger.error("Error finding active prompts for module {}: {}", moduleType, e.getMessage(), e);
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }
    
    /**
     * Finds all prompts (active and inactive) for a specific module type.
     * 
     * @param moduleType The module type
     * @return List of all prompts for the module
     */
    public List<NlsPrompt> findAllPromptsByModule(String moduleType) {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            
            String hql = "FROM NlsPrompt p WHERE p.moduleType = :moduleType " +
                        "ORDER BY p.createdAt DESC";
            
            Query<NlsPrompt> query = session.createQuery(hql, NlsPrompt.class);
            query.setParameter("moduleType", moduleType);
            
            return query.getResultList();
            
        } catch (Exception e) {
            logger.error("Error finding all prompts for module {}: {}", moduleType, e.getMessage(), e);
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }
    
    /**
     * Deactivates all existing prompts for a module (used when adding a new active prompt).
     * 
     * @param moduleType The module type
     * @return Number of prompts deactivated
     */
    public int deactivateAllPromptsForModule(String moduleType) {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            session.beginTransaction();
            
            String hql = "UPDATE NlsPrompt p SET p.isActive = false WHERE p.moduleType = :moduleType";
            
            Query query = session.createQuery(hql);
            query.setParameter("moduleType", moduleType);
            
            int updatedCount = query.executeUpdate();
            session.getTransaction().commit();
            
            logger.info("Deactivated {} prompts for module {}", updatedCount, moduleType);
            return updatedCount;
            
        } catch (Exception e) {
            logger.error("Error deactivating prompts for module {}: {}", moduleType, e.getMessage(), e);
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
     * Saves a new prompt or updates an existing one.
     * 
     * @param prompt The prompt to save
     * @return The saved prompt with generated ID
     */
    public NlsPrompt savePrompt(NlsPrompt prompt) {
        try {
            logger.info("Saving NLS prompt for module: {}", prompt.getModuleType());
            saveOrUpdate(prompt);
            return prompt;
        } catch (Exception e) {
            logger.error("Error saving NLS prompt: {}", e.getMessage(), e);
            throw e;
        }
    }
    
    /**
     * Finds a prompt by its ID.
     * 
     * @param promptId The prompt ID
     * @return The prompt, or null if not found
     */
    public NlsPrompt findById(Long promptId) {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            return session.get(NlsPrompt.class, promptId);
        } catch (Exception e) {
            logger.error("Error finding prompt by ID {}: {}", promptId, e.getMessage(), e);
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }
    
    /**
     * Gets count of active prompts for a module.
     * 
     * @param moduleType The module type
     * @return Count of active prompts
     */
    public Long countActivePromptsByModule(String moduleType) {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            
            String hql = "SELECT COUNT(p) FROM NlsPrompt p WHERE p.moduleType = :moduleType AND p.isActive = true";
            
            Query<Long> query = session.createQuery(hql, Long.class);
            query.setParameter("moduleType", moduleType);
            
            return query.getSingleResult();
            
        } catch (Exception e) {
            logger.error("Error counting active prompts for module {}: {}", moduleType, e.getMessage(), e);
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }
}