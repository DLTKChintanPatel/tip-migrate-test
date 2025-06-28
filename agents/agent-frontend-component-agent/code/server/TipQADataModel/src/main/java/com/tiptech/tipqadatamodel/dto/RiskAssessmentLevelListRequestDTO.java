// LINT_TAG C788E1E393BE062795A66388961DACA7CFAA2E8C087A2587E8D3B26833DF2A4C

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author Anand
 */
public class RiskAssessmentLevelListRequestDTO extends BaseRequestDTO{
    
    private String riskAssessmentLevel;
    private String riskAssessmentDescription;
    @JsonProperty("RStatus")
    private String RStatus;
    private String businessUnit;

    public String getRiskAssessmentLevel() {
        return riskAssessmentLevel;
    }

    public void setRiskAssessmentLevel(String riskAssessmentLevel) {
        this.riskAssessmentLevel = riskAssessmentLevel;
    }

    public String getRiskAssessmentDescription() {
        return riskAssessmentDescription;
    }

    public void setRiskAssessmentDescription(String riskAssessmentDescription) {
        this.riskAssessmentDescription = riskAssessmentDescription;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    
}
