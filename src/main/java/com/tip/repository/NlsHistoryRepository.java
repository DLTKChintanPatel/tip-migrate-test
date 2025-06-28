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
 * Spring Data JPA Repository for Natural Language Search (NLS) query history.
 * 
 * This repository provides data access methods for managing user query history,
 * enabling caching capabilities, cost tracking, and analytics. It supports the
 * core Smart Search functionality by providing fast lookups for repeated queries
 * and comprehensive history management.
 * 
 * Key Features:
 * - Question hash-based caching for performance
 * - User query history with pagination
 * - Cost tracking and analytics
 * - Rate limiting support
 * - Performance-optimized queries
 * 
 * @author TIP Smart Search Team
 * @version 1.0
 */
@Repository
public interface NlsHistoryRepository extends JpaRepository<NlsHistory, Long> {
    
    // ============================================================================
    // CACHING QUERIES
    // ============================================================================
    
    /**
     * Finds a cached query result by question hash, user, and module.
     * This is the primary caching mechanism - if a user asks the same question
     * for the same module, we can return the cached result.
     * 
     * @param questionHash SHA-256 hash of the normalized question
     * @param userId The ID of the user who asked the question
     * @param moduleType The module type being searched
     * @return Optional containing the cached result, or empty if not found
     */
    Optional<NlsHistory> findByQuestionHashAndUserIdAndModuleType(String questionHash, Long userId, String moduleType);
    
    /**
     * Finds recent cached results for a question hash across all users.
     * Useful for analyzing common questions and improving system prompts.
     * 
     * @param questionHash SHA-256 hash of the question
     * @param moduleType The module type being searched
     * @param since Only return results newer than this timestamp
     * @return List of recent history entries for this question
     */
    @Query("SELECT h FROM NlsHistory h WHERE h.questionHash = :questionHash AND h.moduleType = :moduleType AND h.logDate >= :since ORDER BY h.logDate DESC")
    List<NlsHistory> findRecentByQuestionHash(@Param("questionHash") String questionHash, 
                                             @Param("moduleType") String moduleType,
                                             @Param("since") LocalDateTime since);
    
    /**
     * Checks if a question hash exists for any user in a module.
     * Useful for global caching strategies and question popularity analysis.
     * 
     * @param questionHash SHA-256 hash of the question
     * @param moduleType The module type being searched
     * @return true if the question has been asked before in this module
     */
    boolean existsByQuestionHashAndModuleType(String questionHash, String moduleType);
    
    // ============================================================================
    // USER HISTORY QUERIES
    // ============================================================================
    
    /**
     * Gets user query history for a specific module with pagination.
     * Ordered by most recent first.
     * 
     * @param userId The user's ID
     * @param moduleType The module type to filter by
     * @param pageable Pagination parameters
     * @return Page of user's query history for the module
     */
    Page<NlsHistory> findByUserIdAndModuleTypeOrderByLogDateDesc(Long userId, String moduleType, Pageable pageable);
    
    /**
     * Gets user query history for a specific module without pagination.
     * Useful for smaller result sets or when pagination isn't needed.
     * 
     * @param userId The user's ID
     * @param moduleType The module type to filter by
     * @return List of user's query history for the module
     */
    List<NlsHistory> findByUserIdAndModuleTypeOrderByLogDateDesc(Long userId, String moduleType);
    
    /**
     * Gets recent user query history across all modules.
     * Useful for showing user's recent activity regardless of module.
     * 
     * @param userId The user's ID
     * @param since Only return queries newer than this timestamp
     * @return List of user's recent queries across all modules
     */
    @Query("SELECT h FROM NlsHistory h WHERE h.userId = :userId AND h.logDate >= :since ORDER BY h.logDate DESC")
    List<NlsHistory> findRecentUserHistory(@Param("userId") Long userId, @Param("since") LocalDateTime since);
    
    /**
     * Gets user's query history for a specific module within a date range.
     * Useful for detailed user activity analysis.
     * 
     * @param userId The user's ID
     * @param moduleType The module type to filter by
     * @param startDate Start of the date range
     * @param endDate End of the date range
     * @return List of user's queries within the date range
     */
    @Query("SELECT h FROM NlsHistory h WHERE h.userId = :userId AND h.moduleType = :moduleType AND h.logDate >= :startDate AND h.logDate <= :endDate ORDER BY h.logDate DESC")
    List<NlsHistory> findUserHistoryInDateRange(@Param("userId") Long userId,
                                               @Param("moduleType") String moduleType,
                                               @Param("startDate") LocalDateTime startDate,
                                               @Param("endDate") LocalDateTime endDate);
    
    // ============================================================================
    // RATE LIMITING QUERIES
    // ============================================================================
    
    /**
     * Counts user queries since a specific timestamp.
     * Essential for implementing rate limiting to prevent abuse.
     * 
     * @param userId The user's ID
     * @param since Count queries newer than this timestamp
     * @return Number of queries the user has made since the timestamp
     */
    @Query("SELECT COUNT(h) FROM NlsHistory h WHERE h.userId = :userId AND h.logDate >= :since")
    Long countUserQueriesSince(@Param("userId") Long userId, @Param("since") LocalDateTime since);
    
    /**
     * Counts user queries for a specific module since a timestamp.
     * Useful for module-specific rate limiting.
     * 
     * @param userId The user's ID
     * @param moduleType The module type to count for
     * @param since Count queries newer than this timestamp
     * @return Number of queries the user has made for this module since the timestamp
     */
    @Query("SELECT COUNT(h) FROM NlsHistory h WHERE h.userId = :userId AND h.moduleType = :moduleType AND h.logDate >= :since")
    Long countUserModuleQueriesSince(@Param("userId") Long userId, 
                                    @Param("moduleType") String moduleType,
                                    @Param("since") LocalDateTime since);
    
    /**
     * Finds users who have exceeded a query count threshold.
     * Useful for identifying potential abuse or system misuse.
     * 
     * @param threshold The minimum number of queries to trigger inclusion
     * @param since Count queries newer than this timestamp
     * @return List of user IDs who have exceeded the threshold
     */
    @Query("SELECT h.userId FROM NlsHistory h WHERE h.logDate >= :since GROUP BY h.userId HAVING COUNT(h) > :threshold")
    List<Long> findUsersExceedingQueryThreshold(@Param("threshold") Long threshold, @Param("since") LocalDateTime since);
    
    // ============================================================================
    // ANALYTICS AND COST TRACKING QUERIES
    // ============================================================================
    
    /**
     * Calculates total cost for a user within a date range.
     * Essential for cost tracking and billing if applicable.
     * 
     * @param userId The user's ID
     * @param startDate Start of the date range
     * @param endDate End of the date range
     * @return Total cost for the user's queries in the date range
     */
    @Query("SELECT COALESCE(SUM(h.cost), 0) FROM NlsHistory h WHERE h.userId = :userId AND h.logDate >= :startDate AND h.logDate <= :endDate")
    BigDecimal calculateUserCostInRange(@Param("userId") Long userId,
                                       @Param("startDate") LocalDateTime startDate,
                                       @Param("endDate") LocalDateTime endDate);
    
    /**
     * Calculates total cost for all queries within a date range.
     * Useful for overall system cost monitoring.
     * 
     * @param startDate Start of the date range
     * @param endDate End of the date range
     * @return Total cost for all queries in the date range
     */
    @Query("SELECT COALESCE(SUM(h.cost), 0) FROM NlsHistory h WHERE h.logDate >= :startDate AND h.logDate <= :endDate")
    BigDecimal calculateTotalCostInRange(@Param("startDate") LocalDateTime startDate,
                                        @Param("endDate") LocalDateTime endDate);
    
    /**
     * Gets cost statistics by module for a date range.
     * Useful for understanding which modules are most expensive to operate.
     * 
     * @param startDate Start of the date range
     * @param endDate End of the date range
     * @return List of objects containing module cost statistics
     */
    @Query("SELECT h.moduleType as moduleType, " +
           "COUNT(h) as queryCount, " +
           "COALESCE(SUM(h.cost), 0) as totalCost, " +
           "COALESCE(AVG(h.cost), 0) as averageCost " +
           "FROM NlsHistory h " +
           "WHERE h.logDate >= :startDate AND h.logDate <= :endDate " +
           "GROUP BY h.moduleType " +
           "ORDER BY totalCost DESC")
    List<Object[]> getCostStatisticsByModule(@Param("startDate") LocalDateTime startDate,
                                            @Param("endDate") LocalDateTime endDate);
    
    /**
     * Gets token usage statistics for performance monitoring.
     * 
     * @param startDate Start of the date range
     * @param endDate End of the date range
     * @return List of objects containing token usage statistics
     */
    @Query("SELECT h.moduleType as moduleType, " +
           "COUNT(h) as queryCount, " +
           "COALESCE(SUM(h.promptTokens), 0) as totalPromptTokens, " +
           "COALESCE(SUM(h.completionTokens), 0) as totalCompletionTokens, " +
           "COALESCE(AVG(h.promptTokens), 0) as avgPromptTokens, " +
           "COALESCE(AVG(h.completionTokens), 0) as avgCompletionTokens " +
           "FROM NlsHistory h " +
           "WHERE h.logDate >= :startDate AND h.logDate <= :endDate " +
           "GROUP BY h.moduleType " +
           "ORDER BY totalPromptTokens DESC")
    List<Object[]> getTokenUsageStatistics(@Param("startDate") LocalDateTime startDate,
                                          @Param("endDate") LocalDateTime endDate);
    
    // ============================================================================
    // POPULAR QUERIES AND ANALYTICS
    // ============================================================================
    
    /**
     * Finds the most popular questions (by hash) for a module.
     * Useful for understanding common user needs and improving prompts.
     * 
     * @param moduleType The module type to analyze
     * @param since Only consider queries newer than this timestamp
     * @param limit Maximum number of results to return
     * @return List of question hashes ordered by frequency
     */
    @Query(value = "SELECT TOP :limit h.question_hash, COUNT(*) as frequency " +
           "FROM nls_history h " +
           "WHERE h.module_type = :moduleType AND h.log_date >= :since " +
           "GROUP BY h.question_hash " +
           "ORDER BY COUNT(*) DESC", nativeQuery = true)
    List<Object[]> findMostPopularQuestions(@Param("moduleType") String moduleType,
                                           @Param("since") LocalDateTime since,
                                           @Param("limit") int limit);
    
    /**
     * Finds queries that resulted in errors (no query_params generated).
     * Useful for identifying problematic questions and improving the AI model.
     * 
     * @param moduleType The module type to search in
     * @param since Only consider queries newer than this timestamp
     * @return List of history entries that failed to generate parameters
     */
    @Query("SELECT h FROM NlsHistory h WHERE h.moduleType = :moduleType AND h.logDate >= :since AND h.queryParams IS NULL ORDER BY h.logDate DESC")
    List<NlsHistory> findFailedQueries(@Param("moduleType") String moduleType,
                                      @Param("since") LocalDateTime since);
    
    // ============================================================================
    // MAINTENANCE QUERIES
    // ============================================================================
    
    /**
     * Finds old history entries for potential cleanup.
     * Helps manage database size by identifying very old query logs.
     * 
     * @param cutoffDate Delete entries older than this date
     * @return List of old history entries
     */
    List<NlsHistory> findByLogDateBefore(LocalDateTime cutoffDate);
    
    /**
     * Counts entries older than a specific date.
     * Useful for planning cleanup operations.
     * 
     * @param cutoffDate Count entries older than this date
     * @return Number of entries that would be affected by cleanup
     */
    long countByLogDateBefore(LocalDateTime cutoffDate);
    
    /**
     * Finds duplicate question hashes that might indicate caching issues.
     * 
     * @param userId The user to check for duplicates
     * @param moduleType The module to check within
     * @return List of question hashes that appear multiple times for the same user/module
     */
    @Query("SELECT h.questionHash FROM NlsHistory h WHERE h.userId = :userId AND h.moduleType = :moduleType GROUP BY h.questionHash HAVING COUNT(h) > 1")
    List<String> findDuplicateQuestionHashes(@Param("userId") Long userId, @Param("moduleType") String moduleType);
    
    // ============================================================================
    // DEFAULT METHOD IMPLEMENTATIONS
    // ============================================================================
    
    /**
     * Convenient method to check if a question is cached for a user.
     * 
     * @param questionHash The question hash to check
     * @param userId The user ID
     * @param moduleType The module type
     * @return true if a cached result exists
     */
    default boolean isQuestionCached(String questionHash, Long userId, String moduleType) {
        return findByQuestionHashAndUserIdAndModuleType(questionHash, userId, moduleType).isPresent();
    }
    
    /**
     * Gets recent user history with a default limit.
     * 
     * @param userId The user's ID
     * @param moduleType The module type
     * @return List of user's 10 most recent queries for the module
     */
    default List<NlsHistory> getRecentUserHistory(Long userId, String moduleType) {
        return findByUserIdAndModuleTypeOrderByLogDateDesc(userId, moduleType)
                .stream()
                .limit(10)
                .collect(java.util.stream.Collectors.toList());
    }
    
    /**
     * Checks if a user has exceeded rate limits.
     * 
     * @param userId The user's ID
     * @param maxQueries Maximum allowed queries
     * @param timeWindow Time window to check (e.g., last hour)
     * @return true if the user has exceeded the rate limit
     */
    default boolean hasUserExceededRateLimit(Long userId, Long maxQueries, LocalDateTime timeWindow) {
        return countUserQueriesSince(userId, timeWindow) >= maxQueries;
    }
}