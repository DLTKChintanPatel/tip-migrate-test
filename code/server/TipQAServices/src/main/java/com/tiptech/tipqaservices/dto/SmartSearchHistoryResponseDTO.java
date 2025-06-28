package com.tiptech.tipqaservices.dto;

import java.util.List;
import java.util.ArrayList;

/**
 * Data Transfer Object for Smart Search history responses
 * Following TIP's established DTO patterns
 * 
 * @author Agent 3 - Server-Side Reorganizer
 * @version 1.0.0
 */
public class SmartSearchHistoryResponseDTO {

    private List<SmartSearchHistoryItemDTO> questions;

    // Default constructor
    public SmartSearchHistoryResponseDTO() {
        this.questions = new ArrayList<>();
    }

    // Constructor with questions
    public SmartSearchHistoryResponseDTO(List<SmartSearchHistoryItemDTO> questions) {
        this.questions = questions != null ? questions : new ArrayList<>();
    }

    // Getters and setters
    public List<SmartSearchHistoryItemDTO> getQuestions() {
        return questions;
    }

    public void setQuestions(List<SmartSearchHistoryItemDTO> questions) {
        this.questions = questions != null ? questions : new ArrayList<>();
    }

    // Utility methods
    public void addQuestion(SmartSearchHistoryItemDTO question) {
        if (this.questions == null) {
            this.questions = new ArrayList<>();
        }
        this.questions.add(question);
    }

    public int getCount() {
        return questions != null ? questions.size() : 0;
    }

    public boolean isEmpty() {
        return questions == null || questions.isEmpty();
    }

    @Override
    public String toString() {
        return "SmartSearchHistoryResponseDTO{" +
                "questions=" + (questions != null ? questions.size() + " items" : "null") +
                '}';
    }
}