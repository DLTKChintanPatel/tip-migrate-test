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
 * Repository interface for NLS (Natural Language Search) Query History
 * 
 * Provides data access operations for managing user query history,
 * caching support, and AI service cost tracking.
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
@Repository
public interface NlsHistoryRepository extends JpaRepository<NlsHistory, Long> {
    
    /**
     * Find cached query by question hash, user ID, and module type
     * This is the primary method for cache lookup to avoid duplicate AI calls
     * 
     * @param questionHash the SHA-256 hash of the normalized question
     * @param userId the user ID who asked the question
     * @param moduleType the module type (e.g., "NC", "IP", "DM")
     * @return Optional containing the cached history entry
     */
    Optional<NlsHistory> findByQuestionHashAndUserIdAndModuleType(String questionHash, Long userId, String moduleType);
    
    /**
     * Find user's query history for a specific module with pagination
     * 
     * @param userId the user ID
     * @param moduleType the module type
     * @param pageable pagination information
     * @return Page of history entries ordered by log date (newest first)
     */
    Page<NlsHistory> findByUserIdAndModuleTypeOrderByLogDateDesc(Long userId, String moduleType, Pageable pageable);
    
    /**
     * Find user's query history for a specific module without pagination
     * 
     * @param userId the user ID
     * @param moduleType the module type
     * @return List of history entries ordered by log date (newest first)
     */
    List<NlsHistory> findByUserIdAndModuleTypeOrderByLogDateDesc(Long userId, String moduleType);
    
    /**
     * Find all query history for a user across all modules
     * 
     * @param userId the user ID
     * @param pageable pagination information
     * @return Page of history entries ordered by log date (newest first)
     */
    Page<NlsHistory> findByUserIdOrderByLogDateDesc(Long userId, Pageable pageable);
    
    /**
     * Find recent query history for a user and module since a specific date
     * 
     * @param userId the user ID
     * @param moduleType the module type
     * @param since the date threshold
     * @return List of recent history entries
     */
    @Query("SELECT h FROM NlsHistory h WHERE h.userId = :userId AND h.moduleType = :moduleType AND h.logDate >= :since ORDER BY h.logDate DESC")
    List<NlsHistory> findRecentHistory(@Param("userId") Long userId, @Param("moduleType") String moduleType, @Param("since") LocalDateTime since);
    
    /**
     * Count user queries since a specific date (for rate limiting)
     * 
     * @param userId the user ID
     * @param since the date threshold
     * @return count of queries since the date
     */
    @Query("SELECT COUNT(h) FROM NlsHistory h WHERE h.userId = :userId AND h.logDate >= :since")
    Long countUserQueriesSince(@Param("userId") Long userId, @Param("since") LocalDateTime since);
    
    /**
     * Count user queries for a specific module since a date
     * 
     * @param userId the user ID
     * @param moduleType the module type
     * @param since the date threshold
     * @return count of module-specific queries since the date
     */
    @Query("SELECT COUNT(h) FROM NlsHistory h WHERE h.userId = :userId AND h.moduleType = :moduleType AND h.logDate >= :since")
    Long countUserModuleQueriesSince(@Param("userId") Long userId, @Param("moduleType") String moduleType, @Param("since") LocalDateTime since);
    
    /**
     * Find history entries by module type
     * 
     * @param moduleType the module type
     * @param pageable pagination information
     * @return Page of history entries for the module
     */
    Page<NlsHistory> findByModuleTypeOrderByLogDateDesc(String moduleType, Pageable pageable);
    
    /**
     * Find history entries with cost information (non-cached queries)
     * 
     * @param pageable pagination information
     * @return Page of history entries that have cost data
     */
    @Query("SELECT h FROM NlsHistory h WHERE h.cost IS NOT NULL AND h.cost > 0 ORDER BY h.logDate DESC")
    Page<NlsHistory> findEntriesWithCost(Pageable pageable);
    
    /**
     * Find cached entries (entries without cost)
     * 
     * @param pageable pagination information
     * @return Page of cached history entries
     */
    @Query("SELECT h FROM NlsHistory h WHERE h.cost IS NULL OR h.cost = 0 ORDER BY h.logDate DESC")
    Page<NlsHistory> findCachedEntries(Pageable pageable);
    
    /**
     * Calculate total cost for a user since a specific date
     * 
     * @param userId the user ID
     * @param since the date threshold
     * @return total cost for the user since the date
     */
    @Query("SELECT COALESCE(SUM(h.cost), 0) FROM NlsHistory h WHERE h.userId = :userId AND h.logDate >= :since AND h.cost IS NOT NULL")
    BigDecimal calculateUserCostSince(@Param("userId") Long userId, @Param("since") LocalDateTime since);
    
    /**
     * Calculate total cost for all users since a specific date
     * 
     * @param since the date threshold
     * @return total cost across all users since the date
     */
    @Query("SELECT COALESCE(SUM(h.cost), 0) FROM NlsHistory h WHERE h.logDate >= :since AND h.cost IS NOT NULL")
    BigDecimal calculateTotalCostSince(@Param("since") LocalDateTime since);
    
    /**
     * Calculate total tokens used by a user since a specific date
     * 
     * @param userId the user ID
     * @param since the date threshold
     * @return total tokens used by the user
     */
    @Query("SELECT COALESCE(SUM(h.promptTokens + h.completionTokens), 0) FROM NlsHistory h WHERE h.userId = :userId AND h.logDate >= :since AND h.promptTokens IS NOT NULL AND h.completionTokens IS NOT NULL")
    Long calculateUserTokensSince(@Param("userId") Long userId, @Param("since") LocalDateTime since);
    
    /**
     * Find most expensive queries
     * 
     * @param pageable pagination information
     * @return Page of history entries ordered by cost (highest first)
     */
    @Query("SELECT h FROM NlsHistory h WHERE h.cost IS NOT NULL ORDER BY h.cost DESC")
    Page<NlsHistory> findMostExpensiveQueries(Pageable pageable);
    
    /**
     * Find queries by AI model
     * 
     * @param aiModel the AI model name
     * @param pageable pagination information
     * @return Page of history entries for the specific AI model
     */
    Page<NlsHistory> findByAiModelOrderByLogDateDesc(String aiModel, Pageable pageable);
    
    /**
     * Get usage statistics by module type
     * 
     * @param since the date threshold
     * @return List of objects containing module type and usage statistics
     */
    @Query("SELECT h.moduleType as moduleType, COUNT(h) as queryCount, " +
           "COALESCE(SUM(h.cost), 0) as totalCost, " +
           "COALESCE(SUM(h.promptTokens + h.completionTokens), 0) as totalTokens " +
           "FROM NlsHistory h WHERE h.logDate >= :since " +
           "GROUP BY h.moduleType ORDER BY COUNT(h) DESC")
    List<Object[]> getUsageStatisticsByModule(@Param("since") LocalDateTime since);
    
    /**
     * Get usage statistics by user
     * 
     * @param since the date threshold
     * @param pageable pagination information
     * @return Page of objects containing user statistics
     */
    @Query("SELECT h.userId as userId, COUNT(h) as queryCount, " +
           "COALESCE(SUM(h.cost), 0) as totalCost, " +
           "COALESCE(SUM(h.promptTokens + h.completionTokens), 0) as totalTokens " +
           "FROM NlsHistory h WHERE h.logDate >= :since " +
           "GROUP BY h.userId ORDER BY COUNT(h) DESC")
    Page<Object[]> getUserUsageStatistics(@Param("since") LocalDateTime since, Pageable pageable);
    
    /**
     * Find entries with failed parsing (no query params)
     * 
     * @param pageable pagination information
     * @return Page of entries where query parsing failed
     */
    @Query("SELECT h FROM NlsHistory h WHERE h.queryParams IS NULL OR h.queryParams = '' ORDER BY h.logDate DESC")
    Page<NlsHistory> findFailedParsingEntries(Pageable pageable);
    
    /**
     * Find duplicate questions (same hash) from different users
     * 
     * @param minOccurrences minimum number of times the question was asked
     * @return List of question hashes that appear multiple times
     */
    @Query("SELECT h.questionHash FROM NlsHistory h GROUP BY h.questionHash HAVING COUNT(DISTINCT h.userId) >= :minOccurrences")
    List<String> findPopularQuestionHashes(@Param("minOccurrences") Long minOccurrences);
    
    /**
     * Clean up old history entries (for maintenance)
     * 
     * @param before the date before which entries should be deleted
     * @return number of entries deleted
     */
    @Query("DELETE FROM NlsHistory h WHERE h.logDate < :before")
    int deleteHistoryBefore(@Param("before") LocalDateTime before);
    
    /**
     * Find top questions by frequency
     * 
     * @param pageable pagination information
     * @return Page of objects containing question and frequency
     */
    @Query("SELECT h.question as question, COUNT(h) as frequency " +
           "FROM NlsHistory h WHERE h.logDate >= :since " +
           "GROUP BY h.question ORDER BY COUNT(h) DESC")
    Page<Object[]> findTopQuestionsBySince(@Param("since") LocalDateTime since, Pageable pageable);
    
    /**
     * Default method for checking if query exists in cache
     * 
     * @param questionHash the question hash
     * @param userId the user ID
     * @param moduleType the module type
     * @return true if cached entry exists with valid query params
     */
    default boolean isCached(String questionHash, Long userId, String moduleType) {
        Optional<NlsHistory> cached = findByQuestionHashAndUserIdAndModuleType(questionHash, userId, moduleType);
        return cached.isPresent() && cached.get().hasQueryParams();
    }
    
    /**
     * Get recent user queries limited to a specific count
     * 
     * @param userId the user ID
     * @param moduleType the module type
     * @param limit maximum number of entries to return
     * @return List of recent queries limited to the specified count
     */
    default List<NlsHistory> findRecentUserQueries(Long userId, String moduleType, int limit) {
        return findByUserIdAndModuleTypeOrderByLogDateDesc(userId, moduleType, 
               org.springframework.data.domain.PageRequest.of(0, limit)).getContent();
    }
}