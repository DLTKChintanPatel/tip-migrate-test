// LINT_TAG B0977963F240C51F313946E58225A6A1F252D448D32ACB1F0B103C256E634EA4
/*
 * Natural Language Search History Response DTO
 * 
 * DTO for returning user query history
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.MESSAGE_TYPE;

import java.util.List;

/**
 * Response DTO for NLS query history.
 * Contains list of user's recent queries with metadata.
 * 
 * @author Agent 4 - REST API Agent
 */
public class NlsHistoryResponseDTO extends BaseDTO {
    
    private List<NlsHistoryItemDTO> questions;
    private Integer totalCount;
    private Integer limit;
    private Integer offset;
    
    /**
     * Default constructor
     */
    public NlsHistoryResponseDTO() {
        super();
    }
    
    /**
     * Constructor with message
     */
    public NlsHistoryResponseDTO(String message, MESSAGE_TYPE messageType) {
        super(message, messageType);
    }
    
    /**
     * Constructor with history data
     */
    public NlsHistoryResponseDTO(List<NlsHistoryItemDTO> questions) {
        this.questions = questions;
        this.setMessageType(MESSAGE_TYPE.SUCCESS);
    }
    
    /**
     * Static factory method for successful response
     */
    public static NlsHistoryResponseDTO success(List<NlsHistoryItemDTO> questions) {
        NlsHistoryResponseDTO response = new NlsHistoryResponseDTO();
        response.setQuestions(questions);
        response.setMessageType(MESSAGE_TYPE.SUCCESS);
        return response;
    }
    
    /**
     * Static factory method for error response
     */
    public static NlsHistoryResponseDTO error(String message) {
        NlsHistoryResponseDTO response = new NlsHistoryResponseDTO();
        response.setMessage(message);
        response.setMessageType(MESSAGE_TYPE.ERROR);
        return response;
    }
    
    // Getters and Setters
    
    public List<NlsHistoryItemDTO> getQuestions() {
        return questions;
    }
    
    public void setQuestions(List<NlsHistoryItemDTO> questions) {
        this.questions = questions;
    }
    
    public Integer getTotalCount() {
        return totalCount;
    }
    
    public void setTotalCount(Integer totalCount) {
        this.totalCount = totalCount;
    }
    
    public Integer getLimit() {
        return limit;
    }
    
    public void setLimit(Integer limit) {
        this.limit = limit;
    }
    
    public Integer getOffset() {
        return offset;
    }
    
    public void setOffset(Integer offset) {
        this.offset = offset;
    }
    
    /**
     * Convenience method to check if response has data
     */
    public boolean hasQuestions() {
        return questions != null && !questions.isEmpty();
    }
    
    /**
     * Convenience method to get number of questions returned
     */
    public int getQuestionCount() {
        return questions != null ? questions.size() : 0;
    }
    
    @Override
    public String toString() {
        return "NlsHistoryResponseDTO{" +
                "questionCount=" + getQuestionCount() +
                ", totalCount=" + totalCount +
                ", limit=" + limit +
                ", offset=" + offset +
                ", message='" + getMessage() + '\'' +
                ", messageType=" + getMessageType() +
                '}';
    }
}