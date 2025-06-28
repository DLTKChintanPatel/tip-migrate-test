package com.tip.dto.nls;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * Response DTO for Natural Language Search history.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsHistoryResponse {
    
    /**
     * List of history items
     */
    private List<NlsHistoryItem> questions;
    
    /**
     * Total number of history items available (for pagination)
     */
    private Long totalCount;
    
    /**
     * Constructor for simple response without total count
     */
    public NlsHistoryResponse(List<NlsHistoryItem> questions) {
        this.questions = questions;
        this.totalCount = questions != null ? (long) questions.size() : 0L;
    }
}