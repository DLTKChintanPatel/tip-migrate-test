package com.tip.dto.nls;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

/**
 * DTO for Natural Language Search history response
 * Contains list of user query history items
 * 
 * @author Agent 3 - Core Backend Services Agent
 * @version 1.0
 * @since 2025-06-28
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class NlsHistoryResponse {

    /**
     * List of history items
     */
    private List<NlsHistoryItem> questions;

    /**
     * Total count of available history items (before pagination)
     */
    private Integer totalCount;

    /**
     * Whether there are more items available
     */
    private Boolean hasMore;

    /**
     * Message for user feedback (optional)
     */
    private String message;

    /**
     * Message type: "info", "warning", "error"
     */
    private String messageType;

    /**
     * Constructor with just questions list
     * 
     * @param questions list of history items
     */
    public NlsHistoryResponse(List<NlsHistoryItem> questions) {
        this.questions = questions;
        this.totalCount = questions != null ? questions.size() : 0;
        this.hasMore = false;
        this.messageType = "info";
    }

    /**
     * Static factory method for successful response
     * 
     * @param questions list of history items
     * @return success response
     */
    public static NlsHistoryResponse success(List<NlsHistoryItem> questions) {
        return new NlsHistoryResponse(questions, questions != null ? questions.size() : 0, false, null, "info");
    }

    /**
     * Static factory method for successful response with pagination info
     * 
     * @param questions list of history items
     * @param totalCount total available items
     * @param hasMore whether more items are available
     * @return success response with pagination
     */
    public static NlsHistoryResponse success(List<NlsHistoryItem> questions, Integer totalCount, Boolean hasMore) {
        return new NlsHistoryResponse(questions, totalCount, hasMore, null, "info");
    }

    /**
     * Static factory method for empty response
     * 
     * @return empty response
     */
    public static NlsHistoryResponse empty() {
        return new NlsHistoryResponse(new ArrayList<>(), 0, false, "No query history found", "info");
    }

    /**
     * Static factory method for empty response with custom message
     * 
     * @param message custom message
     * @return empty response with message
     */
    public static NlsHistoryResponse empty(String message) {
        return new NlsHistoryResponse(new ArrayList<>(), 0, false, message, "info");
    }

    /**
     * Static factory method for error response
     * 
     * @param message error message
     * @return error response
     */
    public static NlsHistoryResponse error(String message) {
        return new NlsHistoryResponse(new ArrayList<>(), 0, false, message, "error");
    }

    /**
     * Check if this response has history items
     * 
     * @return true if questions list is not empty
     */
    public boolean hasItems() {
        return questions != null && !questions.isEmpty();
    }

    /**
     * Get the number of items in this response
     * 
     * @return count of items
     */
    public int getItemCount() {
        return questions != null ? questions.size() : 0;
    }

    /**
     * Check if this is a successful response
     * 
     * @return true if not an error response
     */
    public boolean isSuccess() {
        return !"error".equals(messageType);
    }

    /**
     * Add a history item to the response
     * 
     * @param item history item to add
     */
    public void addItem(NlsHistoryItem item) {
        if (questions == null) {
            questions = new ArrayList<>();
        }
        questions.add(item);
        if (totalCount != null) {
            totalCount++;
        }
    }

    /**
     * Get questions for a specific module type
     * 
     * @param moduleType module type to filter by
     * @return filtered list of history items
     */
    public List<NlsHistoryItem> getQuestionsForModule(String moduleType) {
        if (questions == null || moduleType == null) {
            return new ArrayList<>();
        }
        
        List<NlsHistoryItem> filtered = new ArrayList<>();
        for (NlsHistoryItem item : questions) {
            if (moduleType.equals(item.getModuleType())) {
                filtered.add(item);
            }
        }
        return filtered;
    }

    /**
     * Get only cached questions (those with query parameters)
     * 
     * @return filtered list of cached history items
     */
    public List<NlsHistoryItem> getCachedQuestions() {
        if (questions == null) {
            return new ArrayList<>();
        }
        
        List<NlsHistoryItem> cached = new ArrayList<>();
        for (NlsHistoryItem item : questions) {
            if (item.isCached()) {
                cached.add(item);
            }
        }
        return cached;
    }

    @Override
    public String toString() {
        return String.format("NlsHistoryResponse{itemCount=%d, totalCount=%d, hasMore=%s, messageType='%s'}", 
                           getItemCount(), totalCount, hasMore, messageType);
    }
}