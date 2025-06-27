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
 * Repository interface for NLS (Natural Language Search) Prompts
 * 
 * Provides data access operations for managing AI system prompts by module type.
 * Includes custom query methods for finding active prompts and managing prompt versioning.
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
@Repository
public interface NlsPromptRepository extends JpaRepository<NlsPrompt, Long> {
    
    /**
     * Find the most recent active prompt for a specific module type
     * 
     * @param moduleType the module type to search for (e.g., "NC", "IP", "DM")
     * @return Optional containing the active prompt, or empty if none found
     */
    Optional<NlsPrompt> findFirstByModuleTypeAndIsActiveTrueOrderByCreatedAtDesc(String moduleType);
    
    /**
     * Find all active prompts for a specific module type, ordered by creation date
     * 
     * @param moduleType the module type to search for
     * @return List of active prompts for the module
     */
    List<NlsPrompt> findByModuleTypeAndIsActiveTrueOrderByCreatedAtDesc(String moduleType);
    
    /**
     * Find all prompts for a specific module type, regardless of active status
     * 
     * @param moduleType the module type to search for
     * @return List of all prompts for the module
     */
    List<NlsPrompt> findByModuleTypeOrderByCreatedAtDesc(String moduleType);
    
    /**
     * Find all active prompts across all modules
     * 
     * @return List of all active prompts
     */
    List<NlsPrompt> findByIsActiveTrueOrderByModuleTypeAscCreatedAtDesc();
    
    /**
     * Custom query to find active prompts by module with performance optimization
     * 
     * @param moduleType the module type to search for
     * @return List of active prompts with optimized fetching
     */
    @Query("SELECT p FROM NlsPrompt p WHERE p.moduleType = :moduleType AND p.isActive = true ORDER BY p.createdAt DESC")
    List<NlsPrompt> findActivePromptsByModule(@Param("moduleType") String moduleType);
    
    /**
     * Count active prompts for a specific module
     * 
     * @param moduleType the module type to count for
     * @return number of active prompts for the module
     */
    @Query("SELECT COUNT(p) FROM NlsPrompt p WHERE p.moduleType = :moduleType AND p.isActive = true")
    Long countActivePromptsByModule(@Param("moduleType") String moduleType);
    
    /**
     * Find prompts created by a specific user
     * 
     * @param createdBy the user ID who created the prompts
     * @return List of prompts created by the user
     */
    List<NlsPrompt> findByCreatedByOrderByCreatedAtDesc(Long createdBy);
    
    /**
     * Find prompts modified after a specific date
     * 
     * @param since the date threshold
     * @return List of prompts modified after the date
     */
    List<NlsPrompt> findByModifiedAtAfterOrderByModifiedAtDesc(LocalDateTime since);
    
    /**
     * Find prompts with text containing specific keywords (case-insensitive)
     * 
     * @param keyword the keyword to search for in prompt text
     * @return List of prompts containing the keyword
     */
    @Query("SELECT p FROM NlsPrompt p WHERE LOWER(p.promptText) LIKE LOWER(CONCAT('%', :keyword, '%')) ORDER BY p.modifiedAt DESC")
    List<NlsPrompt> findByPromptTextContainingIgnoreCase(@Param("keyword") String keyword);
    
    /**
     * Find all distinct module types that have prompts
     * 
     * @return List of distinct module types
     */
    @Query("SELECT DISTINCT p.moduleType FROM NlsPrompt p ORDER BY p.moduleType")
    List<String> findDistinctModuleTypes();
    
    /**
     * Find all distinct module types that have active prompts
     * 
     * @return List of distinct module types with active prompts
     */
    @Query("SELECT DISTINCT p.moduleType FROM NlsPrompt p WHERE p.isActive = true ORDER BY p.moduleType")
    List<String> findDistinctModuleTypesWithActivePrompts();
    
    /**
     * Custom method to get statistics about prompts
     * 
     * @return List of objects containing module type and prompt count
     */
    @Query("SELECT p.moduleType as moduleType, COUNT(p) as totalCount, " +
           "SUM(CASE WHEN p.isActive = true THEN 1 ELSE 0 END) as activeCount " +
           "FROM NlsPrompt p GROUP BY p.moduleType ORDER BY p.moduleType")
    List<Object[]> getPromptStatistics();
    
    /**
     * Find prompts that exceed a certain text length threshold
     * 
     * @param lengthThreshold the minimum length threshold
     * @return List of prompts with text length exceeding threshold
     */
    @Query("SELECT p FROM NlsPrompt p WHERE LENGTH(p.promptText) > :lengthThreshold ORDER BY LENGTH(p.promptText) DESC")
    List<NlsPrompt> findPromptsExceedingLength(@Param("lengthThreshold") Integer lengthThreshold);
    
    /**
     * Deactivate all prompts for a specific module (for bulk operations)
     * This is typically used when activating a new prompt version
     * 
     * @param moduleType the module type to deactivate prompts for
     * @return number of prompts updated
     */
    @Query("UPDATE NlsPrompt p SET p.isActive = false, p.modifiedAt = CURRENT_TIMESTAMP WHERE p.moduleType = :moduleType AND p.isActive = true")
    int deactivateAllPromptsForModule(@Param("moduleType") String moduleType);
    
    /**
     * Default method providing convenient access to the most recent active prompt
     * This is the primary method that should be used by services
     * 
     * @param moduleType the module type to get the active prompt for
     * @return Optional containing the active prompt
     */
    default Optional<NlsPrompt> findActivePromptByModule(String moduleType) {
        return findFirstByModuleTypeAndIsActiveTrueOrderByCreatedAtDesc(moduleType);
    }
    
    /**
     * Check if a module has any active prompts
     * 
     * @param moduleType the module type to check
     * @return true if the module has at least one active prompt
     */
    default boolean hasActivePrompt(String moduleType) {
        return countActivePromptsByModule(moduleType) > 0;
    }
    
    /**
     * Get the total number of active prompts across all modules
     * 
     * @return total count of active prompts
     */
    default Long getTotalActivePromptCount() {
        return countByIsActiveTrue();
    }
    
    /**
     * Find count of active prompts (built-in method)
     */
    Long countByIsActiveTrue();
    
    /**
     * Find count of prompts by module type
     */
    Long countByModuleType(String moduleType);
}