package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;


/**
 * Thread-safe utility class for collecting custom data attachment requests during report generation.
 * Uses ThreadLocal to ensure thread isolation for concurrent web requests.
 * 
 * This class specifically handles attachments that are part of custom data segments in traveler reports,
 * collecting them during report generation and making them available for download.
 */
public class CustomDataAttachmentCollector {
    
    // ThreadLocal storage for custom data attachment groups by step
    private static final ThreadLocal<Map<Long, List<AttachmentRequestDTO>>> CUSTOM_DATA_ATTACHMENTS_BY_STEP = new ThreadLocal<>();
    
    // ThreadLocal storage for current step being processed
    private static final ThreadLocal<Long> CURRENT_STEP_ORDER = new ThreadLocal<>();
    
    /**
     * Initialize custom data attachment collection for the current thread.
     * Should be called at the start of report generation.
     */
    public static void initializeCollection() {
        if (CUSTOM_DATA_ATTACHMENTS_BY_STEP.get() == null) {
            CUSTOM_DATA_ATTACHMENTS_BY_STEP.set(new HashMap<>());
        }
    }
    
    /**
     * Set the current step being processed for custom data attachment collection.
     * 
     * @param stepOrder The step serial number
     */
    public static void setCurrentStep(Long stepOrder) {
        CURRENT_STEP_ORDER.set(stepOrder);
    }
    
    /**
     * Collect a custom data attachment request for the current step.
     * 
     * @param attachmentRequest The custom data attachment request to collect
     */
    public static void collectAttachment(AttachmentRequestDTO attachmentRequest) {
        Map<Long, List<AttachmentRequestDTO>> collectorMap = CUSTOM_DATA_ATTACHMENTS_BY_STEP.get();
        Long currentStepSn = CURRENT_STEP_ORDER.get();
        
        if (collectorMap != null && currentStepSn != null) {
            collectorMap.computeIfAbsent(currentStepSn, k -> new ArrayList<>()).add(attachmentRequest);
        }
    }
    
    /**
     * Get collected custom data attachments for a specific step.
     * 
     * @param stepOrder The step serial number
     * @return List of custom data attachment requests for the step, or empty list if none found
     */
    public static List<AttachmentRequestDTO> getAttachmentsForStep(Long stepOrder) {
        Map<Long, List<AttachmentRequestDTO>> collectorMap = CUSTOM_DATA_ATTACHMENTS_BY_STEP.get();
        if (collectorMap != null && collectorMap.containsKey(stepOrder)) {
            return new ArrayList<>(collectorMap.get(stepOrder));
        }
        return new ArrayList<>();
    }

    /**
     * Clear all collected custom data attachments for the current thread.
     * MUST be called to prevent memory leaks in web applications.
     */
    public static void clearAll() {
        CUSTOM_DATA_ATTACHMENTS_BY_STEP.remove();
        CURRENT_STEP_ORDER.remove();
    }
}