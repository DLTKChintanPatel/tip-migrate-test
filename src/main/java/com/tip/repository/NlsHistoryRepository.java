package com.tip.repository;

import com.tip.entity.NlsHistory;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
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
}