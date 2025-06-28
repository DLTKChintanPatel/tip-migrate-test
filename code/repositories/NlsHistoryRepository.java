package com.tip.repository;

import com.tip.entity.NlsHistory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
 * JPA Repository interface for NlsHistory entities
 * Provides data access methods for user query history and caching
 * 
 * @author Agent 2 - JPA Entity and Repository Agent
 * @version 1.0
 * @since 2025-06-28
 */
@Repository
public interface NlsHistoryRepository extends JpaRepository<NlsHistory, Long> {

    /**
     * Find cached query result by question hash, user ID, and module type
     * This is the primary caching mechanism for repeated queries
     * 
     * @param questionHash SHA-256 hash of the normalized question
     * @param userId the user ID who made the original query
     * @param moduleType the module type for the query
     * @return Optional containing cached result, or empty if not found
     */
    Optional<NlsHistory> findByQuestionHashAndUserIdAndModuleType(String questionHash, Long userId, String moduleType);

    /**
     * Find user's query history for a specific module with pagination
     * Returns most recent queries first
     * 
     * @param userId the user ID
     * @param moduleType the module type
     * @param pageable pagination parameters
     * @return Page of history entries
     */
    Page<NlsHistory> findByUserIdAndModuleTypeOrderByLogDateDesc(Long userId, String moduleType, Pageable pageable);

    /**
     * Find user's query history for a specific module (without pagination)
     * Limited to recent entries to prevent performance issues
     * 
     * @param userId the user ID
     * @param moduleType the module type
     * @return List of history entries (most recent first)
     */
    List<NlsHistory> findByUserIdAndModuleTypeOrderByLogDateDesc(Long userId, String moduleType);

    /**
     * Find all query history for a user across all modules
     * 
     * @param userId the user ID
     * @param pageable pagination parameters
     * @return Page of history entries
     */
    Page<NlsHistory> findByUserIdOrderByLogDateDesc(Long userId, Pageable pageable);

    /**
     * Find history by business PK
     * 
     * @param nlsHistoryPk the business primary key
     * @return Optional containing the history entry, or empty if not found
     */
    Optional<NlsHistory> findByNlsHistoryPk(Long nlsHistoryPk);

    /**
     * Count user queries within a specific time period
     * Used for rate limiting enforcement
     * 
     * @param userId the user ID
     * @param since the start time for counting
     * @return count of queries since the specified time
     */
    @Query("SELECT COUNT(h) FROM NlsHistory h WHERE h.userId = :userId AND h.logDate >= :since")
    long countUserQueriesSince(@Param("userId") Long userId, @Param("since") LocalDateTime since);

    /**
     * Find user's recent query history within a time period
     * 
     * @param userId the user ID
     * @param moduleType the module type (optional - can be null for all modules)
     * @param since the start time for the search
     * @return List of recent history entries
     */
    @Query("SELECT h FROM NlsHistory h WHERE h.userId = :userId AND " +
           "(:moduleType IS NULL OR h.moduleType = :moduleType) AND " +
           "h.logDate >= :since ORDER BY h.logDate DESC")
    List<NlsHistory> findRecentHistory(@Param("userId") Long userId, 
                                      @Param("moduleType") String moduleType, 
                                      @Param("since") LocalDateTime since);

    /**
     * Find entries with cached query parameters (successful AI processing)
     * Useful for analyzing successful query patterns
     * 
     * @param moduleType the module type (optional)
     * @param since the start time for the search
     * @return List of cached entries
     */
    @Query("SELECT h FROM NlsHistory h WHERE " +
           "(:moduleType IS NULL OR h.moduleType = :moduleType) AND " +
           "h.queryParams IS NOT NULL AND " +
           "h.logDate >= :since ORDER BY h.logDate DESC")
    List<NlsHistory> findCachedEntries(@Param("moduleType") String moduleType, 
                                      @Param("since") LocalDateTime since);

    /**
     * Find entries without cached query parameters (failed AI processing)
     * Useful for troubleshooting and improving prompts
     * 
     * @param moduleType the module type (optional)
     * @param since the start time for the search
     * @return List of failed entries
     */
    @Query("SELECT h FROM NlsHistory h WHERE " +
           "(:moduleType IS NULL OR h.moduleType = :moduleType) AND " +
           "h.queryParams IS NULL AND " +
           "h.logDate >= :since ORDER BY h.logDate DESC")
    List<NlsHistory> findFailedEntries(@Param("moduleType") String moduleType, 
                                      @Param("since") LocalDateTime since);

    /**
     * Search history entries by question content
     * 
     * @param searchText the text to search for in questions
     * @param userId the user ID (optional - can be null for all users)
     * @param moduleType the module type (optional - can be null for all modules)
     * @return List of matching history entries
     */
    @Query("SELECT h FROM NlsHistory h WHERE " +
           "(:userId IS NULL OR h.userId = :userId) AND " +
           "(:moduleType IS NULL OR h.moduleType = :moduleType) AND " +
           "LOWER(h.question) LIKE LOWER(CONCAT('%', :searchText, '%')) " +
           "ORDER BY h.logDate DESC")
    List<NlsHistory> searchByQuestion(@Param("searchText") String searchText,
                                     @Param("userId") Long userId,
                                     @Param("moduleType") String moduleType);

    /**
     * Get AI usage statistics for cost tracking
     * 
     * @param userId the user ID (optional - can be null for all users)
     * @param moduleType the module type (optional - can be null for all modules) 
     * @param since the start time for statistics
     * @return List of Object arrays containing [userId, moduleType, totalQueries, totalCost, avgTokens]
     */
    @Query("SELECT h.userId, h.moduleType, COUNT(h), SUM(h.cost), AVG(h.promptTokens + h.completionTokens) " +
           "FROM NlsHistory h WHERE " +
           "(:userId IS NULL OR h.userId = :userId) AND " +
           "(:moduleType IS NULL OR h.moduleType = :moduleType) AND " +
           "h.logDate >= :since AND h.cost IS NOT NULL " +
           "GROUP BY h.userId, h.moduleType " +
           "ORDER BY SUM(h.cost) DESC")
    List<Object[]> getUsageStatistics(@Param("userId") Long userId,
                                     @Param("moduleType") String moduleType,
                                     @Param("since") LocalDateTime since);

    /**
     * Get total cost for a user within a time period
     * 
     * @param userId the user ID
     * @param since the start time for cost calculation
     * @return total cost, or 0 if no costs recorded
     */
    @Query("SELECT COALESCE(SUM(h.cost), 0) FROM NlsHistory h WHERE h.userId = :userId AND h.logDate >= :since")
    BigDecimal getTotalCostForUser(@Param("userId") Long userId, @Param("since") LocalDateTime since);

    /**
     * Get average response time metrics
     * Note: This assumes response time can be calculated from token counts or other metrics
     * 
     * @param moduleType the module type (optional)
     * @param since the start time for metrics
     * @return List of Object arrays containing [moduleType, avgPromptTokens, avgCompletionTokens, avgCost]
     */
    @Query("SELECT h.moduleType, AVG(h.promptTokens), AVG(h.completionTokens), AVG(h.cost) " +
           "FROM NlsHistory h WHERE " +
           "(:moduleType IS NULL OR h.moduleType = :moduleType) AND " +
           "h.logDate >= :since AND h.promptTokens IS NOT NULL " +
           "GROUP BY h.moduleType " +
           "ORDER BY h.moduleType")
    List<Object[]> getPerformanceMetrics(@Param("moduleType") String moduleType, 
                                        @Param("since") LocalDateTime since);

    /**
     * Find most popular questions (by hash frequency)
     * Helps identify common query patterns
     * 
     * @param moduleType the module type (optional)
     * @param since the start time for analysis
     * @param limit maximum number of results
     * @return List of Object arrays containing [questionHash, firstQuestion, count]
     */
    @Query("SELECT h.questionHash, MIN(h.question), COUNT(h) " +
           "FROM NlsHistory h WHERE " +
           "(:moduleType IS NULL OR h.moduleType = :moduleType) AND " +
           "h.logDate >= :since " +
           "GROUP BY h.questionHash " +
           "HAVING COUNT(h) > 1 " +
           "ORDER BY COUNT(h) DESC")
    List<Object[]> findPopularQuestions(@Param("moduleType") String moduleType,
                                       @Param("since") LocalDateTime since,
                                       Pageable pageable);

    /**
     * Delete old history entries for cleanup
     * Removes entries older than specified date
     * 
     * @param before the cutoff date for deletion
     * @return number of entries deleted
     */
    @Query("DELETE FROM NlsHistory h WHERE h.logDate < :before")
    int deleteOldEntries(@Param("before") LocalDateTime before);

    /**
     * Find queries by AI model used
     * Useful for comparing different model performances
     * 
     * @param aiModel the AI model name
     * @param since the start time for search
     * @return List of history entries using the specified model
     */
    List<NlsHistory> findByAiModelAndLogDateAfterOrderByLogDateDesc(String aiModel, LocalDateTime since);

    /**
     * Count total queries across all users and modules
     * 
     * @param since the start time for counting
     * @return total count of queries
     */
    @Query("SELECT COUNT(h) FROM NlsHistory h WHERE h.logDate >= :since")
    long countAllQueriesSince(@Param("since") LocalDateTime since);

    /**
     * Get distinct AI models used
     * 
     * @return List of AI model names that have been used
     */
    @Query("SELECT DISTINCT h.aiModel FROM NlsHistory h WHERE h.aiModel IS NOT NULL ORDER BY h.aiModel")
    List<String> findDistinctAiModels();

    /**
     * Find queries with high token usage (potential optimization targets)
     * 
     * @param tokenThreshold minimum total token count
     * @param since the start time for search
     * @return List of high-token queries
     */
    @Query("SELECT h FROM NlsHistory h WHERE " +
           "(h.promptTokens + h.completionTokens) >= :tokenThreshold AND " +
           "h.logDate >= :since " +
           "ORDER BY (h.promptTokens + h.completionTokens) DESC")
    List<NlsHistory> findHighTokenQueries(@Param("tokenThreshold") int tokenThreshold,
                                         @Param("since") LocalDateTime since);

    /**
     * Get cache hit rate statistics
     * 
     * @param moduleType the module type (optional)
     * @param since the start time for statistics
     * @return List of Object arrays containing [moduleType, totalQueries, cachedQueries, hitRate]
     */
    @Query("SELECT h.moduleType, COUNT(h), " +
           "SUM(CASE WHEN h.questionHash IN (SELECT h2.questionHash FROM NlsHistory h2 WHERE h2.logDate < h.logDate) THEN 1 ELSE 0 END), " +
           "CAST(SUM(CASE WHEN h.questionHash IN (SELECT h2.questionHash FROM NlsHistory h2 WHERE h2.logDate < h.logDate) THEN 1 ELSE 0 END) AS DOUBLE) / COUNT(h) * 100 " +
           "FROM NlsHistory h WHERE " +
           "(:moduleType IS NULL OR h.moduleType = :moduleType) AND " +
           "h.logDate >= :since " +
           "GROUP BY h.moduleType " +
           "ORDER BY h.moduleType")
    List<Object[]> getCacheHitRateStats(@Param("moduleType") String moduleType,
                                       @Param("since") LocalDateTime since);

    /**
     * Default method to get recent queries for a user (convenience method)
     * 
     * @param userId the user ID
     * @param moduleType the module type
     * @param hours number of hours to look back
     * @return List of recent queries
     */
    default List<NlsHistory> getRecentQueriesForUser(Long userId, String moduleType, int hours) {
        LocalDateTime since = LocalDateTime.now().minusHours(hours);
        return findRecentHistory(userId, moduleType, since);
    }

    /**
     * Default method to check if a query is cached
     * 
     * @param questionHash the question hash
     * @param userId the user ID  
     * @param moduleType the module type
     * @return true if a cached result exists
     */
    default boolean isQueryCached(String questionHash, Long userId, String moduleType) {
        return findByQuestionHashAndUserIdAndModuleType(questionHash, userId, moduleType).isPresent();
    }

    /**
     * Default method to get user's query count for rate limiting
     * 
     * @param userId the user ID
     * @param hours number of hours to look back
     * @return count of queries in the time period
     */
    default long getUserQueryCount(Long userId, int hours) {
        LocalDateTime since = LocalDateTime.now().minusHours(hours);
        return countUserQueriesSince(userId, since);
    }
}