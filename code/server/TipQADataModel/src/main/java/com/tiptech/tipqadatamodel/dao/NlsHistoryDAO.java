// LINT_TAG B0977963F240C51F313946E58225A6A1F252D448D32ACB1F0B103C256E634EA4
/*
 * Natural Language Search (NLS) History Data Access Object
 * 
 * Handles database operations for NLS query history and caching.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.NlsHistory;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.query.Query;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

/**
 * DAO for managing NLS query history and caching.
 * Provides methods for caching queries and retrieving user history.
 * 
 * @author Agent 4 - REST API Agent
 */
@Repository(value = "NlsHistoryDAO")
@Transactional
public class NlsHistoryDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(NlsHistoryDAO.class);
    
    /**
     * Finds a cached query by hash, user, and module for caching purposes.
     * 
     * @param questionHash The SHA256 hash of the question
     * @param userId The user ID
     * @param moduleType The module type
     * @return The cached history record, or null if not found
     */
    public NlsHistory findCachedQuery(String questionHash, Long userId, String moduleType) {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            
            String hql = "FROM NlsHistory h WHERE h.questionHash = :questionHash " +
                        "AND h.userId = :userId AND h.moduleType = :moduleType " +
                        "AND h.queryParams IS NOT NULL " +
                        "ORDER BY h.logDate DESC";
            
            Query<NlsHistory> query = session.createQuery(hql, NlsHistory.class);
            query.setParameter("questionHash", questionHash);
            query.setParameter("userId", userId);
            query.setParameter("moduleType", moduleType);
            query.setMaxResults(1);
            
            List<NlsHistory> results = query.getResultList();
            return results.isEmpty() ? null : results.get(0);
            
        } catch (Exception e) {
            logger.error("Error finding cached query for hash {}, user {}, module {}: {}", 
                        questionHash, userId, moduleType, e.getMessage(), e);
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }
    
    /**
     * Gets user query history for a specific module with pagination.
     * 
     * @param userId The user ID
     * @param moduleType The module type
     * @param limit Maximum number of records to return
     * @return List of user's recent queries
     */
    public List<NlsHistory> getUserHistory(Long userId, String moduleType, int limit) {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            
            String hql = "FROM NlsHistory h WHERE h.userId = :userId AND h.moduleType = :moduleType " +
                        "ORDER BY h.logDate DESC";
            
            Query<NlsHistory> query = session.createQuery(hql, NlsHistory.class);
            query.setParameter("userId", userId);
            query.setParameter("moduleType", moduleType);
            query.setMaxResults(limit);
            
            return query.getResultList();
            
        } catch (Exception e) {
            logger.error("Error getting user history for user {}, module {}: {}", 
                        userId, moduleType, e.getMessage(), e);
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }
    
    /**
     * Gets user query history for all modules with pagination.
     * 
     * @param userId The user ID
     * @param limit Maximum number of records to return
     * @return List of user's recent queries across all modules
     */
    public List<NlsHistory> getUserHistoryAllModules(Long userId, int limit) {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            
            String hql = "FROM NlsHistory h WHERE h.userId = :userId ORDER BY h.logDate DESC";
            
            Query<NlsHistory> query = session.createQuery(hql, NlsHistory.class);
            query.setParameter("userId", userId);
            query.setMaxResults(limit);
            
            return query.getResultList();
            
        } catch (Exception e) {
            logger.error("Error getting user history for user {}: {}", userId, e.getMessage(), e);
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }
    
    /**
     * Gets recent history within a time period for rate limiting.
     * 
     * @param userId The user ID
     * @param moduleType The module type (optional, null for all modules)
     * @param since The cutoff time
     * @return List of recent queries
     */
    public List<NlsHistory> getRecentHistory(Long userId, String moduleType, LocalDateTime since) {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            
            String hql;
            if (moduleType != null) {
                hql = "FROM NlsHistory h WHERE h.userId = :userId AND h.moduleType = :moduleType " +
                     "AND h.logDate >= :since ORDER BY h.logDate DESC";
            } else {
                hql = "FROM NlsHistory h WHERE h.userId = :userId AND h.logDate >= :since " +
                     "ORDER BY h.logDate DESC";
            }
            
            Query<NlsHistory> query = session.createQuery(hql, NlsHistory.class);
            query.setParameter("userId", userId);
            query.setParameter("since", since);
            if (moduleType != null) {
                query.setParameter("moduleType", moduleType);
            }
            
            return query.getResultList();
            
        } catch (Exception e) {
            logger.error("Error getting recent history for user {}, module {}: {}", 
                        userId, moduleType, e.getMessage(), e);
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }
    
    /**
     * Counts user queries since a specific time for rate limiting.
     * 
     * @param userId The user ID
     * @param since The cutoff time
     * @return Count of queries since the specified time
     */
    public Long countUserQueriesSince(Long userId, LocalDateTime since) {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            
            String hql = "SELECT COUNT(h) FROM NlsHistory h WHERE h.userId = :userId AND h.logDate >= :since";
            
            Query<Long> query = session.createQuery(hql, Long.class);
            query.setParameter("userId", userId);
            query.setParameter("since", since);
            
            return query.getSingleResult();
            
        } catch (Exception e) {
            logger.error("Error counting user queries for user {} since {}: {}", 
                        userId, since, e.getMessage(), e);
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }
    
    /**
     * Saves a new history record.
     * 
     * @param history The history record to save
     * @return The saved history record with generated ID
     */
    public NlsHistory saveHistory(NlsHistory history) {
        try {
            logger.debug("Saving NLS history record for user: {}, module: {}", 
                        history.getUserId(), history.getModuleType());
            saveOrUpdate(history);
            return history;
        } catch (Exception e) {
            logger.error("Error saving NLS history: {}", e.getMessage(), e);
            throw e;
        }
    }
    
    /**
     * Finds a history record by its ID.
     * 
     * @param historyId The history ID
     * @return The history record, or null if not found
     */
    public NlsHistory findById(Long historyId) {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            return session.get(NlsHistory.class, historyId);
        } catch (Exception e) {
            logger.error("Error finding history by ID {}: {}", historyId, e.getMessage(), e);
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }
    
    /**
     * Deletes old history records beyond a retention period.
     * 
     * @param cutoffDate Records older than this date will be deleted
     * @return Number of records deleted
     */
    public int deleteOldHistory(LocalDateTime cutoffDate) {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            session.beginTransaction();
            
            String hql = "DELETE FROM NlsHistory h WHERE h.logDate < :cutoffDate";
            
            Query query = session.createQuery(hql);
            query.setParameter("cutoffDate", cutoffDate);
            
            int deletedCount = query.executeUpdate();
            session.getTransaction().commit();
            
            logger.info("Deleted {} old NLS history records before {}", deletedCount, cutoffDate);
            return deletedCount;
            
        } catch (Exception e) {
            logger.error("Error deleting old history records: {}", e.getMessage(), e);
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
     * Gets usage statistics for monitoring and reporting.
     * 
     * @param moduleType The module type (optional, null for all modules)
     * @param since Starting date for statistics
     * @return List of usage data (can be customized based on requirements)
     */
    public List<Object[]> getUsageStatistics(String moduleType, LocalDateTime since) {
        Session session = null;
        try {
            session = sessionFactory.openSession();
            
            String sql;
            if (moduleType != null) {
                sql = "SELECT module_type, COUNT(*) as query_count, " +
                     "AVG(CAST(prompt_tokens AS FLOAT)) as avg_prompt_tokens, " +
                     "AVG(CAST(completion_tokens AS FLOAT)) as avg_completion_tokens, " +
                     "SUM(cost) as total_cost " +
                     "FROM nls_history WHERE module_type = :moduleType AND log_date >= :since " +
                     "GROUP BY module_type";
            } else {
                sql = "SELECT module_type, COUNT(*) as query_count, " +
                     "AVG(CAST(prompt_tokens AS FLOAT)) as avg_prompt_tokens, " +
                     "AVG(CAST(completion_tokens AS FLOAT)) as avg_completion_tokens, " +
                     "SUM(cost) as total_cost " +
                     "FROM nls_history WHERE log_date >= :since " +
                     "GROUP BY module_type";
            }
            
            Query<Object[]> query = session.createNativeQuery(sql, Object[].class);
            query.setParameter("since", since);
            if (moduleType != null) {
                query.setParameter("moduleType", moduleType);
            }
            
            return query.getResultList();
            
        } catch (Exception e) {
            logger.error("Error getting usage statistics for module {}: {}", moduleType, e.getMessage(), e);
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
        }
    }
}