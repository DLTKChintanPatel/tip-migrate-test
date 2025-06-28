package com.tip.repository;

import com.tip.entity.NlsPrompt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
<<<<<<< HEAD
 * Repository interface for NLS Prompt operations.
 * Handles storage and retrieval of system prompts for AI processing.
 */
@Repository
public interface NlsPromptRepository extends JpaRepository<NlsPrompt, Long> {
    
    /**
     * Find the most recent active prompt for a specific module type.
     */
    Optional<NlsPrompt> findFirstByModuleTypeAndIsActiveTrueOrderByCreatedAtDesc(String moduleType);
    
    /**
     * Find all active prompts for a specific module type.
     */
    List<NlsPrompt> findByModuleTypeAndIsActiveTrueOrderByCreatedAtDesc(String moduleType);
    
    /**
     * Find active prompts by module with custom query for better control.
     */
    @Query("SELECT p FROM NlsPrompt p WHERE p.moduleType = :moduleType AND p.isActive = true " +
           "ORDER BY p.createdAt DESC")
    List<NlsPrompt> findActivePromptsByModule(@Param("moduleType") String moduleType);
    
    /**
     * Convenience method to find the active prompt for a module.
     * Uses the most recent active prompt.
     */
    default Optional<NlsPrompt> findActivePromptByModule(String moduleType) {
        return findFirstByModuleTypeAndIsActiveTrueOrderByCreatedAtDesc(moduleType);
    }
    
    /**
     * Find all prompts for a module (active and inactive) for management purposes.
     */
    List<NlsPrompt> findByModuleTypeOrderByCreatedAtDesc(String moduleType);
    
    /**
     * Deactivate all prompts for a module (used when setting a new active prompt).
     */
    @Query("UPDATE NlsPrompt p SET p.isActive = false WHERE p.moduleType = :moduleType")
    void deactivateAllPromptsForModule(@Param("moduleType") String moduleType);
    
    /**
     * Get all distinct module types that have prompts.
     */
    @Query("SELECT DISTINCT p.moduleType FROM NlsPrompt p WHERE p.isActive = true")
    List<String> findAllActiveModuleTypes();
    
    /**
     * Count active prompts for a module.
     */
    @Query("SELECT COUNT(p) FROM NlsPrompt p WHERE p.moduleType = :moduleType AND p.isActive = true")
    Long countActivePromptsByModule(@Param("moduleType") String moduleType);
=======
 * Repository interface for NlsPrompt entity
 * Provides CRUD operations and custom queries for system prompts
 */
@Repository
public interface NlsPromptRepository extends JpaRepository<NlsPrompt, Long> {

    /**
     * Find active prompt by module type
     * @param moduleType the module type to search for
     * @return Optional containing the active prompt for the module
     */
    @Query("SELECT p FROM NlsPrompt p WHERE p.moduleType = :moduleType AND p.isActive = true ORDER BY p.createdAt DESC")
    Optional<NlsPrompt> findActivePromptByModuleType(@Param("moduleType") String moduleType);

    /**
     * Find all prompts by module type (active and inactive)
     * @param moduleType the module type to search for
     * @return List of prompts for the module type
     */
    List<NlsPrompt> findByModuleTypeOrderByCreatedAtDesc(String moduleType);

    /**
     * Find all active prompts
     * @return List of all active prompts
     */
    List<NlsPrompt> findByIsActiveTrueOrderByModuleTypeAscCreatedAtDesc();

    /**
     * Find all prompts created by a specific user
     * @param createdBy the user ID who created the prompts
     * @return List of prompts created by the user
     */
    List<NlsPrompt> findByCreatedByOrderByCreatedAtDesc(Long createdBy);

    /**
     * Check if an active prompt exists for a module type
     * @param moduleType the module type to check
     * @return true if an active prompt exists
     */
    boolean existsByModuleTypeAndIsActiveTrue(String moduleType);

    /**
     * Count prompts by module type and active status
     * @param moduleType the module type
     * @param isActive the active status
     * @return count of prompts matching criteria
     */
    long countByModuleTypeAndIsActive(String moduleType, Boolean isActive);

    /**
     * Deactivate all prompts for a module type
     * @param moduleType the module type
     * @param modifiedBy the user making the change
     * @return number of rows updated
     */
    @Query("UPDATE NlsPrompt p SET p.isActive = false, p.modifiedBy = :modifiedBy, p.modifiedAt = CURRENT_TIMESTAMP " +
           "WHERE p.moduleType = :moduleType AND p.isActive = true")
    int deactivateAllPromptsForModule(@Param("moduleType") String moduleType, @Param("modifiedBy") Long modifiedBy);

    /**
     * Find prompts containing specific text (case-insensitive)
     * @param searchText the text to search for
     * @return List of prompts containing the search text
     */
    @Query("SELECT p FROM NlsPrompt p WHERE LOWER(p.promptText) LIKE LOWER(CONCAT('%', :searchText, '%')) " +
           "ORDER BY p.modifiedAt DESC, p.createdAt DESC")
    List<NlsPrompt> findByPromptTextContainingIgnoreCase(@Param("searchText") String searchText);

    /**
     * Get prompt statistics by module type
     * @return List of arrays containing [moduleType, totalCount, activeCount]
     */
    @Query("SELECT p.moduleType, COUNT(p), SUM(CASE WHEN p.isActive = true THEN 1 ELSE 0 END) " +
           "FROM NlsPrompt p GROUP BY p.moduleType ORDER BY p.moduleType")
    List<Object[]> getPromptStatisticsByModule();

    /**
     * Find the most recently created prompt for each module type
     * @return List of most recent prompts per module
     */
    @Query("SELECT p FROM NlsPrompt p WHERE p.createdAt = " +
           "(SELECT MAX(p2.createdAt) FROM NlsPrompt p2 WHERE p2.moduleType = p.moduleType) " +
           "ORDER BY p.moduleType")
    List<NlsPrompt> findMostRecentPromptPerModule();
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
}