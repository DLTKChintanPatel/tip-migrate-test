package com.tip.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Pattern;
import javax.validation.constraints.Size;

/**
 * DTO for Natural Language Search query requests
 */
public class NlsQueryRequest {

    @NotBlank(message = "Question is required")
    @Size(min = 3, max = 500, message = "Question must be between 3 and 500 characters")
    @JsonProperty("question")
    private String question;

    @NotBlank(message = "Module type is required")
    @Pattern(regexp = "^(NC|IP|DM|CA|AM|CM|RM|SM|GT|TM|RI|WI|SPC|SFE|TC|CH|FAI)$", 
             message = "Invalid module type")
    @JsonProperty("moduleType")
    private String moduleType;

    @JsonProperty("useCache")
    private Boolean useCache = true;

    @JsonProperty("userId")
    private Long userId;

    // Constructors
    public NlsQueryRequest() {}

    public NlsQueryRequest(String question, String moduleType) {
        this.question = question;
        this.moduleType = moduleType;
    }

    public NlsQueryRequest(String question, String moduleType, Long userId) {
        this.question = question;
        this.moduleType = moduleType;
        this.userId = userId;
    }

    // Getters and setters
    public String getQuestion() {
        return question;
    }

    public void setQuestion(String question) {
        this.question = question;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public Boolean getUseCache() {
        return useCache;
    }

    public void setUseCache(Boolean useCache) {
        this.useCache = useCache;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    @Override
    public String toString() {
        return "NlsQueryRequest{" +
                "question='" + question + '\'' +
                ", moduleType='" + moduleType + '\'' +
                ", useCache=" + useCache +
                ", userId=" + userId +
                '}';
    }
}