// LINT_TAG 457AAB0C774E0DE3B2BD3B24B0C60850BC7A75BE68006CD715826C535AAB6A9D
/*
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Paul
 */
public class GAutoLevelDTO {
    
    private long gAutoLevelPk;
    private String autoLevel;
    private String autoLevelDesc;
    private long autoLevelOrder;
    private String planCode;
    private String inspectionLevel;
    private BigDecimal aql;
    private Long percentQty;
    private String businessUnit;
    private String tipDefault;
    private String sampleType;
    // from ext
    private String revisedBy;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateRevised;
    
    public GAutoLevelDTO() {}

    public long getgAutoLevelPk() {
        return gAutoLevelPk;
    }

    public void setgAutoLevelPk(long gAutoLevelPk) {
        this.gAutoLevelPk = gAutoLevelPk;
    }

    public String getAutoLevel() {
        return autoLevel;
    }

    public void setAutoLevel(String autoLevel) {
        this.autoLevel = autoLevel;
    }

    public String getAutoLevelDesc() {
        return autoLevelDesc;
    }

    public void setAutoLevelDesc(String autoLevelDesc) {
        this.autoLevelDesc = autoLevelDesc;
    }

    public long getAutoLevelOrder() {
        return autoLevelOrder;
    }

    public void setAutoLevelOrder(long autoLevelOrder) {
        this.autoLevelOrder = autoLevelOrder;
    }

    public String getPlanCode() {
        return planCode;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
    }

    public String getInspectionLevel() {
        return inspectionLevel;
    }

    public void setInspectionLevel(String inspectionLevel) {
        this.inspectionLevel = inspectionLevel;
    }

    public BigDecimal getAql() {
        return aql;
    }

    public void setAql(BigDecimal aql) {
        this.aql = aql;
    }

    public Long getPercentQty() {
        return percentQty;
    }

    public void setPercentQty(Long percentQty) {
        this.percentQty = percentQty;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getTipDefault() {
        return tipDefault;
    }

    public void setTipDefault(String tipDefault) {
        this.tipDefault = tipDefault;
    }

    public String getSampleType() {
        return sampleType;
    }

    public void setSampleType(String sampleType) {
        this.sampleType = sampleType;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }
    
    
  
}
