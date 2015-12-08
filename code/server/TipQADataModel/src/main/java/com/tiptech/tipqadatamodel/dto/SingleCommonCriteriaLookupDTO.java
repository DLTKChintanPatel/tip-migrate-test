//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class SingleCommonCriteriaLookupDTO extends BaseDTO{
    
    private String critCode;
    private Long critRev;
    private String critDesc;
    private String businessUnit;
    private String measurementReq;
    private BigDecimal specMin;
    private BigDecimal specMax;
    private BigDecimal target;
    private String planCode;
    private Long percentQty;
    private Long instMtsn;
    private String skillLevel;
    private Long attachmentGrp;
    private String measurementType;
    private String toleranceType;
    private String preloadQtyType;
    private Long numberRowsPerPiece;
    private Long attachmentGrpViewable;
    
    public SingleCommonCriteriaLookupDTO(Object[] queryResult){
        this.critCode = (String)queryResult[0];
        this.critRev = (Long)queryResult[0];
        this.critDesc = (String)queryResult[0];
        this.businessUnit = (String)queryResult[0];
        this.measurementReq = (String)queryResult[0];
        this.specMin = (BigDecimal)queryResult[0];
        this.specMax = (BigDecimal)queryResult[0];
        this.target = (BigDecimal)queryResult[0];
        this.planCode = (String)queryResult[0];
        this.percentQty = (Long)queryResult[0];
        this.instMtsn = (Long)queryResult[0];
        this.skillLevel = (String)queryResult[0];
        this.attachmentGrp = (Long)queryResult[0];
        this.measurementType = (String)queryResult[0];
        this.toleranceType = (String)queryResult[0];
        this.preloadQtyType = (String)queryResult[0];
        this.numberRowsPerPiece = (Long)queryResult[0];
        this.attachmentGrpViewable = (Long)queryResult[0];
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public Long getCritRev() {
        return critRev;
    }

    public void setCritRev(Long critRev) {
        this.critRev = critRev;
    }

    public String getCritDesc() {
        return critDesc;
    }

    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMeasurementReq() {
        return measurementReq;
    }

    public void setMeasurementReq(String measurementReq) {
        this.measurementReq = measurementReq;
    }

    public BigDecimal getSpecMin() {
        return specMin;
    }

    public void setSpecMin(BigDecimal specMin) {
        this.specMin = specMin;
    }

    public BigDecimal getSpecMax() {
        return specMax;
    }

    public void setSpecMax(BigDecimal specMax) {
        this.specMax = specMax;
    }

    public BigDecimal getTarget() {
        return target;
    }

    public void setTarget(BigDecimal target) {
        this.target = target;
    }

    public String getPlanCode() {
        return planCode;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
    }

    public Long getPercentQty() {
        return percentQty;
    }

    public void setPercentQty(Long percentQty) {
        this.percentQty = percentQty;
    }

    public Long getInstMtsn() {
        return instMtsn;
    }

    public void setInstMtsn(Long instMtsn) {
        this.instMtsn = instMtsn;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getMeasurementType() {
        return measurementType;
    }

    public void setMeasurementType(String measurementType) {
        this.measurementType = measurementType;
    }

    public String getToleranceType() {
        return toleranceType;
    }

    public void setToleranceType(String toleranceType) {
        this.toleranceType = toleranceType;
    }

    public String getPreloadQtyType() {
        return preloadQtyType;
    }

    public void setPreloadQtyType(String preloadQtyType) {
        this.preloadQtyType = preloadQtyType;
    }

    public Long getNumberRowsPerPiece() {
        return numberRowsPerPiece;
    }

    public void setNumberRowsPerPiece(Long numberRowsPerPiece) {
        this.numberRowsPerPiece = numberRowsPerPiece;
    }

    public Long getAttachmentGrpViewable() {
        return attachmentGrpViewable;
    }

    public void setAttachmentGrpViewable(Long attachmentGrpViewable) {
        this.attachmentGrpViewable = attachmentGrpViewable;
    }
}
