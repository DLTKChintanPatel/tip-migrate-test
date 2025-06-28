package com.tip.repository;

import com.tip.entity.NlsPrompt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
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
}