// LINT_TAG 2D7CE14AAB68D6042D7F2ED49BDFB02C82178D9BD60E13CF991C894C9D93FA1B

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author Anand
 */
public class RiskAssessmentLevelSaveUpdateRequestDTO extends BaseRequestDTO{
    
     private long GRiskAssessmentLevelPk;
     private String riskAssessmentLevel;
     private String riskAssessmentDescription;
     private Long displayOrder;
     @JsonProperty("RStatus")
     private String RStatus;
     private String businessUnit;

    public RiskAssessmentLevelSaveUpdateRequestDTO() {
    }

	
    public RiskAssessmentLevelSaveUpdateRequestDTO(long GRiskAssessmentLevelPk, String riskAssessmentLevel, String RStatus, String businessUnit) {
        this.GRiskAssessmentLevelPk = GRiskAssessmentLevelPk;
        this.riskAssessmentLevel = riskAssessmentLevel;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
    }
    public RiskAssessmentLevelSaveUpdateRequestDTO(long GRiskAssessmentLevelPk, String riskAssessmentLevel, String riskAssessmentDescription, Long displayOrder, String RStatus, String businessUnit) {
       this.GRiskAssessmentLevelPk = GRiskAssessmentLevelPk;
       this.riskAssessmentLevel = riskAssessmentLevel;
       this.riskAssessmentDescription = riskAssessmentDescription;
       this.displayOrder = displayOrder;
       this.RStatus = RStatus;
       this.businessUnit = businessUnit;
    }
   
    public long getGRiskAssessmentLevelPk() {
        return this.GRiskAssessmentLevelPk;
    }
    
    public void setGRiskAssessmentLevelPk(long GRiskAssessmentLevelPk) {
        this.GRiskAssessmentLevelPk = GRiskAssessmentLevelPk;
    }
    public String getRiskAssessmentLevel() {
        return this.riskAssessmentLevel;
    }
    
    public void setRiskAssessmentLevel(String riskAssessmentLevel) {
        this.riskAssessmentLevel = riskAssessmentLevel;
    }
    public String getRiskAssessmentDescription() {
        return this.riskAssessmentDescription;
    }
    
    public void setRiskAssessmentDescription(String riskAssessmentDescription) {
        this.riskAssessmentDescription = riskAssessmentDescription;
    }
    public Long getDisplayOrder() {
        return this.displayOrder;
    }
    
    public void setDisplayOrder(Long displayOrder) {
        this.displayOrder = displayOrder;
    }
    public String getRStatus() {
        return this.RStatus;
    }
    
    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
