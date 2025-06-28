package com.tip.repository;

import com.tip.entity.NlsPrompt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * JPA Repository interface for NlsPrompt entities
 * Provides data access methods for AI system prompts
 * 
 * @author Agent 2 - JPA Entity and Repository Agent
 * @version 1.0
 * @since 2025-06-28
 */
@Repository
public interface NlsPromptRepository extends JpaRepository<NlsPrompt, Long> {

    /**
     * Find the most recent active prompt for a specific module type
     * Returns the latest created active prompt for the given module
     * 
     * @param moduleType the module type (e.g., "NC", "IP", "DM")
     * @return Optional containing the active prompt, or empty if none found
     */
    Optional<NlsPrompt> findFirstByModuleTypeAndIsActiveTrueOrderByCreatedAtDesc(String moduleType);

    /**
     * Find all active prompts for a specific module type
     * Ordered by creation date (newest first)
     * 
     * @param moduleType the module type (e.g., "NC", "IP", "DM")
     * @return List of active prompts for the module
     */
    List<NlsPrompt> findByModuleTypeAndIsActiveTrueOrderByCreatedAtDesc(String moduleType);

    /**
     * Find all prompts for a specific module type (active and inactive)
     * Ordered by creation date (newest first)
     * 
     * @param moduleType the module type (e.g., "NC", "IP", "DM")
     * @return List of all prompts for the module
     */
    List<NlsPrompt> findByModuleTypeOrderByCreatedAtDesc(String moduleType);

    /**
     * Find all active prompts across all modules
     * Useful for administrative purposes
     * 
     * @return List of all active prompts
     */
    List<NlsPrompt> findByIsActiveTrueOrderByModuleTypeAscCreatedAtDesc();

    /**
     * Find prompt by business PK
     * 
     * @param nlsPromptsPk the business primary key
     * @return Optional containing the prompt, or empty if not found
     */
    Optional<NlsPrompt> findByNlsPromptsPk(Long nlsPromptsPk);

    /**
     * Check if an active prompt exists for a module type
     * 
     * @param moduleType the module type to check
     * @return true if an active prompt exists, false otherwise
     */
    boolean existsByModuleTypeAndIsActiveTrue(String moduleType);

    /**
     * Count active prompts for a specific module type
     * 
     * @param moduleType the module type
     * @return count of active prompts
     */
    long countByModuleTypeAndIsActiveTrue(String moduleType);

    /**
     * Custom query to find active prompts by module with additional filtering
     * Uses @Query annotation for complex queries
     * 
     * @param moduleType the module type
     * @return List of active prompts matching criteria
     */
    @Query("SELECT p FROM NlsPrompt p WHERE p.moduleType = :moduleType AND p.isActive = true ORDER BY p.createdAt DESC")
    List<NlsPrompt> findActivePromptsByModule(@Param("moduleType") String moduleType);

    /**
     * Custom query to find prompts by created by user
     * 
     * @param createdBy the user ID who created the prompts
     * @return List of prompts created by the user
     */
    @Query("SELECT p FROM NlsPrompt p WHERE p.createdBy = :createdBy ORDER BY p.createdAt DESC")
    List<NlsPrompt> findPromptsByCreatedBy(@Param("createdBy") Long createdBy);

    /**
     * Custom query to find prompts modified within a date range
     * 
     * @param moduleType the module type (optional - can be null)
     * @param daysBack number of days to look back from current date
     * @return List of recently modified prompts
     */
    @Query("SELECT p FROM NlsPrompt p WHERE " +
           "(:moduleType IS NULL OR p.moduleType = :moduleType) AND " +
           "p.modifiedAt >= CURRENT_TIMESTAMP - :daysBack DAY " +
           "ORDER BY p.modifiedAt DESC")
    List<NlsPrompt> findRecentlyModifiedPrompts(@Param("moduleType") String moduleType, 
                                                @Param("daysBack") int daysBack);

    /**
     * Custom query to search prompts by text content
     * Searches within the prompt text for specific keywords
     * 
     * @param searchText the text to search for
     * @param moduleType the module type (optional - can be null for all modules)
     * @return List of prompts containing the search text
     */
    @Query("SELECT p FROM NlsPrompt p WHERE " +
           "(:moduleType IS NULL OR p.moduleType = :moduleType) AND " +
           "LOWER(p.promptText) LIKE LOWER(CONCAT('%', :searchText, '%')) " +
           "ORDER BY p.modifiedAt DESC")
    List<NlsPrompt> searchPromptsByContent(@Param("searchText") String searchText, 
                                          @Param("moduleType") String moduleType);

    /**
     * Custom query to get prompt statistics by module
     * Returns count of active vs inactive prompts per module
     * 
     * @return List of Object arrays containing [moduleType, isActive, count]
     */
    @Query("SELECT p.moduleType, p.isActive, COUNT(p) FROM NlsPrompt p " +
           "GROUP BY p.moduleType, p.isActive " +
           "ORDER BY p.moduleType, p.isActive DESC")
    List<Object[]> getPromptStatsByModule();

    /**
     * Custom query to find the oldest prompt for a module (for archiving purposes)
     * 
     * @param moduleType the module type
     * @return Optional containing the oldest prompt, or empty if none found
     */
    @Query("SELECT p FROM NlsPrompt p WHERE p.moduleType = :moduleType " +
           "ORDER BY p.createdAt ASC")
    Optional<NlsPrompt> findOldestPromptByModule(@Param("moduleType") String moduleType);

    /**
     * Custom query to deactivate all prompts for a module except the most recent one
     * Used when adding a new prompt to ensure only one active prompt per module
     * 
     * @param moduleType the module type
     * @param excludePromptId the prompt ID to exclude from deactivation (usually the new one)
     * @return number of prompts that were deactivated
     */
    @Query("UPDATE NlsPrompt p SET p.isActive = false, p.modifiedAt = CURRENT_TIMESTAMP " +
           "WHERE p.moduleType = :moduleType AND p.promptId != :excludePromptId AND p.isActive = true")
    int deactivateOtherPromptsForModule(@Param("moduleType") String moduleType, 
                                       @Param("excludePromptId") Long excludePromptId);

    /**
     * Default method implementation for finding active prompt by module
     * Provides a convenient way to get the current active prompt
     * 
     * @param moduleType the module type
     * @return Optional containing the active prompt
     */
    default Optional<NlsPrompt> findActivePromptByModule(String moduleType) {
        return findFirstByModuleTypeAndIsActiveTrueOrderByCreatedAtDesc(moduleType);
    }

    /**
     * Default method to check if a module has any prompts at all
     * 
     * @param moduleType the module type
     * @return true if the module has at least one prompt (active or inactive)
     */
    default boolean hasPromptsForModule(String moduleType) {
        return existsByModuleType(moduleType);
    }

    /**
     * Existence check by module type
     * 
     * @param moduleType the module type
     * @return true if any prompts exist for the module
     */
    boolean existsByModuleType(String moduleType);

    /**
     * Custom method to get all distinct module types that have prompts
     * Useful for getting a list of all modules that have been configured
     * 
     * @return List of distinct module types
     */
    @Query("SELECT DISTINCT p.moduleType FROM NlsPrompt p ORDER BY p.moduleType")
    List<String> findDistinctModuleTypes();

    /**
     * Custom method to find prompts that need template variable updates
     * Searches for prompts containing old template syntax that needs updating
     * 
     * @return List of prompts that may need template updates
     */
    @Query("SELECT p FROM NlsPrompt p WHERE " +
           "p.isActive = true AND " +
           "(p.promptText LIKE '%{{userId}}%' OR p.promptText LIKE '%{{businessUnit}}%') " +
           "ORDER BY p.moduleType, p.createdAt DESC")
    List<NlsPrompt> findPromptsWithTemplateVariables();
}