package com.tiptech.tipqadatamodel.dto;

/**
 * DTO for Work Order validation messages
 * Handles both PREVENT and SOFT warnings separately from main exception results
 *
 * @author Claude Code Assistant
 */
public class WorkOrderValidationDTO {
    private String validationType;
    private String validationKey;
    private String rawData;

    public WorkOrderValidationDTO() {
    }

    public WorkOrderValidationDTO(String validationType, String validationKey, String rawData) {
        this.validationType = validationType;
        this.validationKey = validationKey;
        this.rawData = rawData;
    }

    public String getValidationType() {
        return validationType;
    }

    public void setValidationType(String validationType) {
        this.validationType = validationType;
    }

    public String getValidationKey() {
        return validationKey;
    }

    public void setValidationKey(String validationKey) {
        this.validationKey = validationKey;
    }


    public String getRawData() {
        return rawData;
    }

    public void setRawData(String rawData) {
        this.rawData = rawData;
    }
}