package com.tip.repository;

import com.tip.entity.NlsPrompt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
 * Spring Data JPA Repository for Natural Language Search (NLS) system prompts.
 * 
 * This repository provides data access methods for managing AI system prompts
 * across different TIP modules. It includes both standard CRUD operations and
 * custom query methods for finding active prompts, managing versions, and
 * supporting the modular architecture.
 * 
 * Key Features:
 * - Find active prompts by module type
 * - Version management and rollback support
 * - Performance-optimized queries with proper indexing
 * - Support for prompt lifecycle management
 * 
 * @author TIP Smart Search Team
 * @version 1.0
 */
@Repository
public interface NlsPromptRepository extends JpaRepository<NlsPrompt, Long> {
    
    // ============================================================================
    // ACTIVE PROMPT QUERIES
    // ============================================================================
    
    /**
     * Finds the currently active prompt for a specific module type.
     * Returns the most recently created active prompt if multiple exist.
     * 
     * @param moduleType The module type (e.g., 'NC', 'IP', 'DM')
     * @return Optional containing the active prompt, or empty if none found
     */
    Optional<NlsPrompt> findFirstByModuleTypeAndIsActiveTrueOrderByCreatedAtDesc(String moduleType);
    
    /**
     * Finds all active prompts for a specific module type.
     * Useful for debugging when multiple prompts are accidentally marked active.
     * 
     * @param moduleType The module type (e.g., 'NC', 'IP', 'DM')
     * @return List of active prompts for the module (should typically contain 0 or 1 item)
     */
    List<NlsPrompt> findByModuleTypeAndIsActiveTrueOrderByCreatedAtDesc(String moduleType);
    
    /**
     * Custom query to find the active prompt for a module with explicit ordering.
     * This provides a more explicit alternative to the method name query.
     * 
     * @param moduleType The module type to search for
     * @return Optional containing the active prompt, or empty if none found
     */
    @Query("SELECT p FROM NlsPrompt p WHERE p.moduleType = :moduleType AND p.isActive = true ORDER BY p.createdAt DESC")
    List<NlsPrompt> findActivePromptsByModule(@Param("moduleType") String moduleType);
    
    // ============================================================================
    // VERSION MANAGEMENT QUERIES
    // ============================================================================
    
    /**
     * Finds all prompts for a module, ordered by creation date (newest first).
     * Useful for version history and management.
     * 
     * @param moduleType The module type to search for
     * @return List of all prompts for the module, ordered by creation date
     */
    List<NlsPrompt> findByModuleTypeOrderByCreatedAtDesc(String moduleType);
    
    /**
     * Finds all inactive prompts for a module.
     * Useful for version management and potential rollback scenarios.
     * 
     * @param moduleType The module type to search for
     * @return List of inactive prompts for the module
     */
    List<NlsPrompt> findByModuleTypeAndIsActiveFalseOrderByCreatedAtDesc(String moduleType);
    
    /**
     * Counts the total number of prompts for a module.
     * Useful for monitoring prompt version accumulation.
     * 
     * @param moduleType The module type to count for
     * @return Total number of prompts (active and inactive) for the module
     */
    long countByModuleType(String moduleType);
    
    /**
     * Counts the number of active prompts for a module.
     * Should return 0 or 1 for proper operation; > 1 indicates a problem.
     * 
     * @param moduleType The module type to count for
     * @return Number of active prompts for the module
     */
    long countByModuleTypeAndIsActiveTrue(String moduleType);
    
    // ============================================================================
    // ADMINISTRATIVE QUERIES
    // ============================================================================
    
    /**
     * Finds all prompts created by a specific user.
     * Useful for auditing and user activity tracking.
     * 
     * @param userId The ID of the user who created the prompts
     * @return List of prompts created by the specified user
     */
    List<NlsPrompt> findByCreatedByOrderByCreatedAtDesc(Long userId);
    
    /**
     * Finds all prompts modified by a specific user.
     * Useful for auditing and tracking who made changes.
     * 
     * @param userId The ID of the user who modified the prompts
     * @return List of prompts modified by the specified user
     */
    List<NlsPrompt> findByModifiedByOrderByModifiedAtDesc(Long userId);
    
    /**
     * Finds prompts created within a specific date range.
     * Useful for reporting and analytics.
     * 
     * @param startDate The start of the date range
     * @param endDate The end of the date range
     * @return List of prompts created within the specified date range
     */
    @Query("SELECT p FROM NlsPrompt p WHERE p.createdAt >= :startDate AND p.createdAt <= :endDate ORDER BY p.createdAt DESC")
    List<NlsPrompt> findByCreatedAtBetween(@Param("startDate") LocalDateTime startDate, 
                                          @Param("endDate") LocalDateTime endDate);
    
    /**
     * Finds all currently active prompts across all modules.
     * Useful for system overview and ensuring each module has exactly one active prompt.
     * 
     * @return List of all active prompts
     */
    List<NlsPrompt> findByIsActiveTrueOrderByModuleTypeAscCreatedAtDesc();
    
    // ============================================================================
    // MAINTENANCE QUERIES
    // ============================================================================
    
    /**
     * Finds old inactive prompts that could be candidates for cleanup.
     * Helps manage database size by identifying very old prompt versions.
     * 
     * @param cutoffDate The date before which prompts are considered old
     * @param moduleType The module type to search within
     * @return List of old inactive prompts
     */
    @Query("SELECT p FROM NlsPrompt p WHERE p.moduleType = :moduleType AND p.isActive = false AND p.createdAt < :cutoffDate ORDER BY p.createdAt ASC")
    List<NlsPrompt> findOldInactivePrompts(@Param("moduleType") String moduleType, 
                                          @Param("cutoffDate") LocalDateTime cutoffDate);
    
    /**
     * Gets statistics about prompt usage across all modules.
     * Returns a summary of active/inactive prompts per module.
     * 
     * @return List of objects containing module statistics
     */
    @Query("SELECT p.moduleType as moduleType, " +
           "COUNT(p) as totalPrompts, " +
           "SUM(CASE WHEN p.isActive = true THEN 1 ELSE 0 END) as activePrompts " +
           "FROM NlsPrompt p " +
           "GROUP BY p.moduleType " +
           "ORDER BY p.moduleType")
    List<Object[]> getPromptStatisticsByModule();
    
    // ============================================================================
    // DEFAULT METHOD IMPLEMENTATIONS
    // ============================================================================
    
    /**
     * Convenient method to find the active prompt for a module.
     * Provides a simpler name for the most common operation.
     * 
     * @param moduleType The module type to search for
     * @return Optional containing the active prompt, or empty if none found
     */
    default Optional<NlsPrompt> findActivePromptByModule(String moduleType) {
        return findFirstByModuleTypeAndIsActiveTrueOrderByCreatedAtDesc(moduleType);
    }
    
    /**
     * Checks if a module has an active prompt.
     * 
     * @param moduleType The module type to check
     * @return true if the module has an active prompt, false otherwise
     */
    default boolean hasActivePrompt(String moduleType) {
        return findActivePromptByModule(moduleType).isPresent();
    }
    
    /**
     * Gets the number of prompt versions for a module.
     * Useful for understanding prompt evolution and version management.
     * 
     * @param moduleType The module type to count versions for
     * @return Number of prompt versions (including active and inactive)
     */
    default long getPromptVersionCount(String moduleType) {
        return countByModuleType(moduleType);
    }
    
    /**
     * Validates that a module has exactly one active prompt.
     * Should be used in health checks and administrative tools.
     * 
     * @param moduleType The module type to validate
     * @return true if exactly one active prompt exists, false otherwise
     */
    default boolean validateSingleActivePrompt(String moduleType) {
        return countByModuleTypeAndIsActiveTrue(moduleType) == 1;
    }
}