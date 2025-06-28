package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SmartSearchHistory;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.Query;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Date;

/**
 * Data Access Object for Smart Search History
 * Following TIP's established DAO patterns
 * 
 * @author Agent 3 - Server-Side Reorganizer
 * @version 1.0.0
 */
@Repository
@Transactional
public class SmartSearchHistoryDAO {

    private static final Logger logger = LoggerFactory.getLogger(SmartSearchHistoryDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    /**
     * Save a search history record
     * 
     * @param history The history record to save
     * @return The saved history record with generated ID
     */
    public SmartSearchHistory save(SmartSearchHistory history) {
        logger.debug("Saving smart search history for user: {}", history.getUserId());
        
        try {
            Session session = sessionFactory.getCurrentSession();
            session.saveOrUpdate(history);
            return history;
        } catch (Exception e) {
            logger.error("Error saving smart search history", e);
            throw e;
        }
    }

    /**
     * Find a history record by ID
     * 
     * @param historyId The history record ID
     * @return The history record or null if not found
     */
    @Transactional(readOnly = true)
    public SmartSearchHistory findById(Long historyId) {
        logger.debug("Finding smart search history by ID: {}", historyId);
        
        try {
            Session session = sessionFactory.getCurrentSession();
            return session.get(SmartSearchHistory.class, historyId);
        } catch (Exception e) {
            logger.error("Error finding smart search history by ID: {}", historyId, e);
            return null;
        }
    }

    /**
     * Get recent search history for a user
     * 
     * @param userId The user ID
     * @param moduleType The module type (optional)
     * @param limit Maximum number of records to return
     * @return List of recent search history records
     */
    @Transactional(readOnly = true)
    public List<SmartSearchHistory> getRecentSearches(String userId, String moduleType, int limit) {
        logger.debug("Getting recent searches for user: {}, module: {}, limit: {}", userId, moduleType, limit);
        
        try {
            Session session = sessionFactory.getCurrentSession();
            
            StringBuilder hql = new StringBuilder("FROM SmartSearchHistory WHERE userId = :userId");
            if (moduleType != null && !moduleType.trim().isEmpty()) {
                hql.append(" AND moduleType = :moduleType");
            }
            hql.append(" ORDER BY logDate DESC");
            
            Query<SmartSearchHistory> query = session.createQuery(hql.toString(), SmartSearchHistory.class);
            query.setParameter("userId", userId);
            
            if (moduleType != null && !moduleType.trim().isEmpty()) {
                query.setParameter("moduleType", moduleType);
            }
            
            query.setMaxResults(limit);
            
            List<SmartSearchHistory> results = query.getResultList();
            logger.debug("Found {} recent searches", results.size());
            return results;
            
        } catch (Exception e) {
            logger.error("Error getting recent searches for user: {}", userId, e);
            return new java.util.ArrayList<>();
        }
    }

    /**
     * Find cached query by question hash
     * 
     * @param questionHash The SHA-256 hash of the question
     * @param moduleType The module type
     * @param maxAgeHours Maximum age in hours for cache validity
     * @return The cached history record or null if not found/expired
     */
    @Transactional(readOnly = true)
    public SmartSearchHistory findCachedQuery(String questionHash, String moduleType, int maxAgeHours) {
        logger.debug("Finding cached query for hash: {}, module: {}", questionHash, moduleType);
        
        try {
            Session session = sessionFactory.getCurrentSession();
            
            String hql = "FROM SmartSearchHistory WHERE questionHash = :questionHash " +
                        "AND moduleType = :moduleType " +
                        "AND logDate >= :cutoffDate " +
                        "ORDER BY logDate DESC";
            
            Query<SmartSearchHistory> query = session.createQuery(hql, SmartSearchHistory.class);
            query.setParameter("questionHash", questionHash);
            query.setParameter("moduleType", moduleType);
            
            // Calculate cutoff date for cache validity
            long cutoffTime = System.currentTimeMillis() - (maxAgeHours * 60 * 60 * 1000L);
            query.setParameter("cutoffDate", new Date(cutoffTime));
            
            query.setMaxResults(1);
            
            List<SmartSearchHistory> results = query.getResultList();
            SmartSearchHistory cached = results.isEmpty() ? null : results.get(0);
            
            if (cached != null) {
                logger.debug("Found cached query from: {}", cached.getLogDate());
            } else {
                logger.debug("No valid cached query found");
            }
            
            return cached;
            
        } catch (Exception e) {
            logger.error("Error finding cached query", e);
            return null;
        }
    }

    /**
     * Get search statistics for a user
     * 
     * @param userId The user ID
     * @param moduleType The module type (optional)
     * @param days Number of days to look back
     * @return Map with statistics (count, avgCost, totalTokens, etc.)
     */
    @Transactional(readOnly = true)
    public java.util.Map<String, Object> getUserSearchStats(String userId, String moduleType, int days) {
        logger.debug("Getting search stats for user: {}, module: {}, days: {}", userId, moduleType, days);
        
        try {
            Session session = sessionFactory.getCurrentSession();
            
            StringBuilder hql = new StringBuilder(
                "SELECT " +
                "COUNT(*) as searchCount, " +
                "COALESCE(SUM(cost), 0) as totalCost, " +
                "COALESCE(SUM(promptTokens), 0) as totalPromptTokens, " +
                "COALESCE(SUM(completionTokens), 0) as totalCompletionTokens " +
                "FROM SmartSearchHistory WHERE userId = :userId"
            );
            
            if (moduleType != null && !moduleType.trim().isEmpty()) {
                hql.append(" AND moduleType = :moduleType");
            }
            
            hql.append(" AND logDate >= :cutoffDate");
            
            Query query = session.createQuery(hql.toString());
            query.setParameter("userId", userId);
            
            if (moduleType != null && !moduleType.trim().isEmpty()) {
                query.setParameter("moduleType", moduleType);
            }
            
            // Calculate cutoff date
            long cutoffTime = System.currentTimeMillis() - (days * 24 * 60 * 60 * 1000L);
            query.setParameter("cutoffDate", new Date(cutoffTime));
            
            Object[] result = (Object[]) query.getSingleResult();
            
            java.util.Map<String, Object> stats = new java.util.HashMap<>();
            stats.put("searchCount", result[0]);
            stats.put("totalCost", result[1]);
            stats.put("totalPromptTokens", result[2]);
            stats.put("totalCompletionTokens", result[3]);
            stats.put("periodDays", days);
            
            logger.debug("User stats: {} searches, ${} cost", result[0], result[1]);
            return stats;
            
        } catch (Exception e) {
            logger.error("Error getting user search stats", e);
            return new java.util.HashMap<>();
        }
    }

    /**
     * Delete old history records beyond retention period
     * 
     * @param retentionDays Number of days to retain history
     * @return Number of records deleted
     */
    public int cleanupOldHistory(int retentionDays) {
        logger.info("Cleaning up search history older than {} days", retentionDays);
        
        try {
            Session session = sessionFactory.getCurrentSession();
            
            long cutoffTime = System.currentTimeMillis() - (retentionDays * 24 * 60 * 60 * 1000L);
            Date cutoffDate = new Date(cutoffTime);
            
            String hql = "DELETE FROM SmartSearchHistory WHERE logDate < :cutoffDate";
            Query query = session.createQuery(hql);
            query.setParameter("cutoffDate", cutoffDate);
            
            int deletedCount = query.executeUpdate();
            logger.info("Deleted {} old search history records", deletedCount);
            return deletedCount;
            
        } catch (Exception e) {
            logger.error("Error cleaning up old search history", e);
            return 0;
        }
    }

    /**
     * Update history record with AI service response details
     * 
     * @param historyId The history record ID
     * @param aiModel The AI model used
     * @param promptTokens Number of prompt tokens
     * @param completionTokens Number of completion tokens
     * @param cost Cost of the AI request
     */
    public void updateAIMetrics(Long historyId, String aiModel, Integer promptTokens, 
                               Integer completionTokens, Double cost) {
        logger.debug("Updating AI metrics for history ID: {}", historyId);
        
        try {
            Session session = sessionFactory.getCurrentSession();
            
            String hql = "UPDATE SmartSearchHistory SET " +
                        "aiModel = :aiModel, " +
                        "promptTokens = :promptTokens, " +
                        "completionTokens = :completionTokens, " +
                        "cost = :cost " +
                        "WHERE historyId = :historyId";
            
            Query query = session.createQuery(hql);
            query.setParameter("aiModel", aiModel);
            query.setParameter("promptTokens", promptTokens);
            query.setParameter("completionTokens", completionTokens);
            query.setParameter("cost", cost);
            query.setParameter("historyId", historyId);
            
            int updated = query.executeUpdate();
            logger.debug("Updated AI metrics for {} records", updated);
            
        } catch (Exception e) {
            logger.error("Error updating AI metrics for history ID: {}", historyId, e);
        }
    }
}