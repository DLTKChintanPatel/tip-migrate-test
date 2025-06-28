package com.tip.repository;

import com.tip.entity.NlsHistory;
<<<<<<< HEAD
=======
import org.springframework.data.domain.Page;
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

<<<<<<< HEAD
=======
import java.math.BigDecimal;
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
<<<<<<< HEAD
 * Repository interface for NLS History operations.
 * Handles storage and retrieval of user query history and caching.
 */
@Repository
public interface NlsHistoryRepository extends JpaRepository<NlsHistory, Long> {
    
    /**
     * Find cached query by hash, user ID, and module type.
     * Used for query result caching.
     */
    Optional<NlsHistory> findByQuestionHashAndUserIdAndModuleType(
            String questionHash, Long userId, String moduleType);
    
    /**
     * Get user query history for a specific module with pagination.
     */
    List<NlsHistory> findByUserIdAndModuleTypeOrderByLogDateDesc(
            Long userId, String moduleType, Pageable pageable);
    
    /**
     * Get all user query history for a specific module.
     */
    List<NlsHistory> findByUserIdAndModuleTypeOrderByLogDateDesc(
            Long userId, String moduleType);
    
    /**
     * Get recent query history for a user and module since a specific date.
     */
    @Query("SELECT h FROM NlsHistory h WHERE h.userId = :userId AND h.moduleType = :moduleType " +
           "AND h.logDate >= :since ORDER BY h.logDate DESC")
    List<NlsHistory> findRecentHistory(@Param("userId") Long userId, 
                                      @Param("moduleType") String moduleType, 
                                      @Param("since") LocalDateTime since);
    
    /**
     * Count user queries since a specific date (for rate limiting).
     */
    @Query("SELECT COUNT(h) FROM NlsHistory h WHERE h.userId = :userId AND h.logDate >= :since")
    Long countUserQueriesSince(@Param("userId") Long userId, @Param("since") LocalDateTime since);
    
    /**
     * Get total cost for a user within a time period.
     */
    @Query("SELECT COALESCE(SUM(h.cost), 0.0) FROM NlsHistory h WHERE h.userId = :userId " +
           "AND h.logDate >= :since AND h.logDate <= :until")
    Double getTotalCostForUserInPeriod(@Param("userId") Long userId, 
                                      @Param("since") LocalDateTime since,
                                      @Param("until") LocalDateTime until);
    
    /**
     * Find queries with high cost (for monitoring).
     */
    @Query("SELECT h FROM NlsHistory h WHERE h.cost > :threshold ORDER BY h.cost DESC")
    List<NlsHistory> findHighCostQueries(@Param("threshold") Double threshold, Pageable pageable);
    
    /**
     * Delete old history records (for cleanup).
     */
    @Query("DELETE FROM NlsHistory h WHERE h.logDate < :cutoffDate")
    void deleteOldHistory(@Param("cutoffDate") LocalDateTime cutoffDate);
=======
 * Repository interface for NlsHistory entity
 * Provides CRUD operations and custom queries for query history and analytics
 */
@Repository
public interface NlsHistoryRepository extends JpaRepository<NlsHistory, Long> {

    /**
     * Find cached query result by question hash, user, and module
     * @param questionHash SHA-256 hash of the question
     * @param userId the user ID
     * @param moduleType the module type
     * @return Optional containing the cached query if found
     */
    @Query("SELECT h FROM NlsHistory h WHERE h.questionHash = :questionHash AND h.userId = :userId " +
           "AND h.moduleType = :moduleType ORDER BY h.logDate DESC")
    Optional<NlsHistory> findCachedQuery(@Param("questionHash") String questionHash, 
                                        @Param("userId") Long userId, 
                                        @Param("moduleType") String moduleType);

    /**
     * Find user's query history with pagination
     * @param userId the user ID
     * @param moduleType the module type (optional)
     * @param pageable pagination parameters
     * @return Page of user's query history
     */
    @Query("SELECT h FROM NlsHistory h WHERE h.userId = :userId " +
           "AND (:moduleType IS NULL OR h.moduleType = :moduleType) " +
           "ORDER BY h.logDate DESC")
    Page<NlsHistory> findUserHistory(@Param("userId") Long userId, 
                                    @Param("moduleType") String moduleType,
                                    Pageable pageable);

    /**
     * Find recent queries for a user and module
     * @param userId the user ID
     * @param moduleType the module type
     * @param limit maximum number of results
     * @return List of recent queries
     */
    @Query(value = "SELECT TOP :limit h FROM NlsHistory h WHERE h.userId = :userId " +
                   "AND h.moduleType = :moduleType ORDER BY h.logDate DESC",
           nativeQuery = false)
    List<NlsHistory> findRecentUserQueries(@Param("userId") Long userId, 
                                          @Param("moduleType") String moduleType,
                                          @Param("limit") int limit);

    /**
     * Find queries within date range
     * @param startDate start date
     * @param endDate end date
     * @param pageable pagination parameters
     * @return Page of queries within date range
     */
    Page<NlsHistory> findByLogDateBetweenOrderByLogDateDesc(LocalDateTime startDate, 
                                                           LocalDateTime endDate, 
                                                           Pageable pageable);

    /**
     * Count queries by user and module within date range
     * @param userId the user ID
     * @param moduleType the module type
     * @param startDate start date
     * @param endDate end date
     * @return count of queries
     */
    long countByUserIdAndModuleTypeAndLogDateBetween(Long userId, String moduleType, 
                                                    LocalDateTime startDate, LocalDateTime endDate);

    /**
     * Calculate total cost for user within date range
     * @param userId the user ID
     * @param startDate start date
     * @param endDate end date
     * @return total cost or 0 if no data
     */
    @Query("SELECT COALESCE(SUM(h.cost), 0) FROM NlsHistory h WHERE h.userId = :userId " +
           "AND h.logDate BETWEEN :startDate AND :endDate AND h.cost IS NOT NULL")
    BigDecimal calculateUserCost(@Param("userId") Long userId, 
                                @Param("startDate") LocalDateTime startDate, 
                                @Param("endDate") LocalDateTime endDate);

    /**
     * Get usage statistics by module type within date range
     * @param startDate start date
     * @param endDate end date
     * @return List of arrays containing [moduleType, queryCount, totalTokens, totalCost]
     */
    @Query("SELECT h.moduleType, COUNT(h), COALESCE(SUM(h.promptTokens + h.completionTokens), 0), " +
           "COALESCE(SUM(h.cost), 0) FROM NlsHistory h " +
           "WHERE h.logDate BETWEEN :startDate AND :endDate " +
           "GROUP BY h.moduleType ORDER BY COUNT(h) DESC")
    List<Object[]> getUsageStatisticsByModule(@Param("startDate") LocalDateTime startDate, 
                                             @Param("endDate") LocalDateTime endDate);

    /**
     * Get AI model usage statistics within date range
     * @param startDate start date
     * @param endDate end date
     * @return List of arrays containing [aiModel, queryCount, totalTokens, totalCost]
     */
    @Query("SELECT h.aiModel, COUNT(h), COALESCE(SUM(h.promptTokens + h.completionTokens), 0), " +
           "COALESCE(SUM(h.cost), 0) FROM NlsHistory h " +
           "WHERE h.logDate BETWEEN :startDate AND :endDate AND h.aiModel IS NOT NULL " +
           "GROUP BY h.aiModel ORDER BY COUNT(h) DESC")
    List<Object[]> getAiModelStatistics(@Param("startDate") LocalDateTime startDate, 
                                       @Param("endDate") LocalDateTime endDate);

    /**
     * Find most frequent questions by user
     * @param userId the user ID
     * @param moduleType the module type (optional)
     * @param limit maximum number of results
     * @return List of arrays containing [question, count]
     */
    @Query("SELECT h.question, COUNT(h) as cnt FROM NlsHistory h " +
           "WHERE h.userId = :userId AND (:moduleType IS NULL OR h.moduleType = :moduleType) " +
           "GROUP BY h.question HAVING COUNT(h) > 1 ORDER BY cnt DESC")
    List<Object[]> findMostFrequentQuestions(@Param("userId") Long userId, 
                                            @Param("moduleType") String moduleType,
                                            Pageable pageable);

    /**
     * Delete old history records beyond retention period
     * @param cutoffDate date before which records should be deleted
     * @return number of deleted records
     */
    @Query("DELETE FROM NlsHistory h WHERE h.logDate < :cutoffDate")
    int deleteOldHistory(@Param("cutoffDate") LocalDateTime cutoffDate);

    /**
     * Find queries with high token usage for analysis
     * @param minTokens minimum total tokens threshold
     * @param startDate start date
     * @param endDate end date
     * @return List of high-usage queries
     */
    @Query("SELECT h FROM NlsHistory h WHERE (h.promptTokens + h.completionTokens) >= :minTokens " +
           "AND h.logDate BETWEEN :startDate AND :endDate ORDER BY (h.promptTokens + h.completionTokens) DESC")
    List<NlsHistory> findHighTokenUsageQueries(@Param("minTokens") int minTokens,
                                              @Param("startDate") LocalDateTime startDate,
                                              @Param("endDate") LocalDateTime endDate);

    /**
     * Get daily usage statistics for trending analysis
     * @param startDate start date
     * @param endDate end date
     * @return List of arrays containing [date, queryCount, totalCost]
     */
    @Query("SELECT DATE(h.logDate), COUNT(h), COALESCE(SUM(h.cost), 0) FROM NlsHistory h " +
           "WHERE h.logDate BETWEEN :startDate AND :endDate " +
           "GROUP BY DATE(h.logDate) ORDER BY DATE(h.logDate)")
    List<Object[]> getDailyUsageStatistics(@Param("startDate") LocalDateTime startDate, 
                                          @Param("endDate") LocalDateTime endDate);
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
}