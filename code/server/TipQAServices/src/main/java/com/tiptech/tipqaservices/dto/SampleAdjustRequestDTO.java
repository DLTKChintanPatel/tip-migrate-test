// LINT_TAG EF57312C3ADBDB948E137AA5B48D7E191AA2D07BF40E4510928B6FF7C68239F2
/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import java.math.BigDecimal;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class SampleAdjustRequestDTO extends RequestDTO {

    private Long gAutoLevelPk;
    private String autoLevel;
    private String autoLevelDesc;
    private Long autoLevelOrder;
    private String planCode;
    private String inspectionLevel;
    private BigDecimal aql;
    private Long percentQty;
    private String businessUnit;
    private String tipDefault;
    private String sampleType;

    public SampleAdjustRequestDTO() {
    }

    public Long getgAutoLevelPk() {
        return gAutoLevelPk;
    }

    public void setgAutoLevelPk(Long gAutoLevelPk) {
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

    public Long getAutoLevelOrder() {
        return autoLevelOrder;
    }

    public void setAutoLevelOrder(Long autoLevelOrder) {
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

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        return message;
    }

}
