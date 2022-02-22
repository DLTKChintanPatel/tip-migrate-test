// LINT_TAG 43F94EC3D71E988C2F0287A6C71549BCF2C281BEFEE4C4E997E86C63B47A9BB

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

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
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateRevised;
    private String revisedBy;
    private boolean reactivating;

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

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public boolean isReactivating() {
        return reactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.reactivating = reactivating;
    }
}