package com.tip.dto.nls;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * DTO for Natural Language Search history responses
 * 
 * Contains the list of user query history items along with pagination
 * and summary information.
 * 
 * @author Backend Core Services Agent
 * @version 1.0
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NlsHistoryResponse {
    
    private List<NlsHistoryItem> questions;
    private Integer totalCount;
    private Integer pageSize;
    private Integer currentPage;
    private Boolean hasMore;
    private NlsHistorySummary summary;
    
    /**
     * Constructor with just questions list
     * @param questions the list of history items
     */
    public NlsHistoryResponse(List<NlsHistoryItem> questions) {
        this.questions = questions;
        this.totalCount = questions != null ? questions.size() : 0;
    }
    
    /**
     * Constructor with questions and pagination info
     * @param questions the list of history items
     * @param totalCount total number of available items
     * @param pageSize number of items per page
     * @param currentPage current page number (0-based)
     */
    public NlsHistoryResponse(List<NlsHistoryItem> questions, Integer totalCount, 
                            Integer pageSize, Integer currentPage) {
        this.questions = questions;
        this.totalCount = totalCount;
        this.pageSize = pageSize;
        this.currentPage = currentPage;
        this.hasMore = calculateHasMore();
    }
    
    /**
     * Get the number of questions in this response
     * @return number of questions
     */
    public int getQuestionCount() {
        return questions != null ? questions.size() : 0;
    }
    
    /**
     * Check if there are any questions
     * @return true if questions exist
     */
    public boolean hasQuestions() {
        return questions != null && !questions.isEmpty();
    }
    
    /**
     * Calculate if there are more pages available
     * @return true if more pages exist
     */
    private Boolean calculateHasMore() {
        if (totalCount == null || pageSize == null || currentPage == null) {
            return null;
        }
        int totalPages = (int) Math.ceil((double) totalCount / pageSize);
        return currentPage < totalPages - 1;
    }
    
    /**
     * Get the total number of pages
     * @return total pages
     */
    public Integer getTotalPages() {
        if (totalCount == null || pageSize == null || pageSize == 0) {
            return null;
        }
        return (int) Math.ceil((double) totalCount / pageSize);
    }
    
    /**
     * Get the start index for this page (1-based)
     * @return start index
     */
    public Integer getStartIndex() {
        if (currentPage == null || pageSize == null) {
            return null;
        }
        return (currentPage * pageSize) + 1;
    }
    
    /**
     * Get the end index for this page (1-based)
     * @return end index
     */
    public Integer getEndIndex() {
        if (currentPage == null || pageSize == null) {
            return null;
        }
        int start = currentPage * pageSize;
        int end = start + getQuestionCount();
        return Math.min(end, totalCount != null ? totalCount : end);
    }
    
    /**
     * Check if this is the first page
     * @return true if first page
     */
    public boolean isFirstPage() {
        return currentPage != null && currentPage == 0;
    }
    
    /**
     * Check if this is the last page
     * @return true if last page
     */
    public boolean isLastPage() {
        return Boolean.FALSE.equals(hasMore);
    }
    
    /**
     * Get pagination info as a display string
     * @return formatted pagination info
     */
    public String getPaginationInfo() {
        if (totalCount == null) {
            return "Showing " + getQuestionCount() + " questions";
        }
        
        if (totalCount == 0) {
            return "No questions found";
        }
        
        Integer start = getStartIndex();
        Integer end = getEndIndex();
        
        if (start != null && end != null) {
            return String.format("Showing %d-%d of %d questions", start, end, totalCount);
        }
        
        return String.format("Showing %d of %d questions", getQuestionCount(), totalCount);
    }
    
    /**
     * Create an empty response
     * @return empty history response
     */
    public static NlsHistoryResponse empty() {
        return new NlsHistoryResponse(List.of(), 0, 10, 0);
    }
    
    /**
     * Create a response with error message
     * @param errorMessage the error message
     * @return error response (implemented as empty with summary)
     */
    public static NlsHistoryResponse error(String errorMessage) {
        NlsHistoryResponse response = empty();
        response.summary = new NlsHistorySummary();
        response.summary.setErrorMessage(errorMessage);
        return response;
    }
    
    @Override
    public String toString() {
        return "NlsHistoryResponse{" +
                "questionCount=" + getQuestionCount() +
                ", totalCount=" + totalCount +
                ", currentPage=" + currentPage +
                ", pageSize=" + pageSize +
                ", hasMore=" + hasMore +
                ", paginationInfo='" + getPaginationInfo() + '\'' +
                '}';
    }
}