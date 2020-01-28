// LINT_TAG 9D4249144A7EB13417FB3B73CAC9A4DA2E5743EB78AAE8572CCAABBF93779976
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class SingleCommonCriteriaLookupDTO extends BaseDTO{
    
    private String critCode;
    private Long critRev;
    private String critDesc;
    private String originatingBusinessUnit;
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
        if (queryResult == null){
            this.message = "There is no result that matches the given query.";
            return;
        }
        this.critCode = (String)queryResult[0];
        if (queryResult[1] != null) {
            this.critRev = ((BigDecimal) queryResult[1]).longValueExact();
        }
        this.critDesc = (String)queryResult[2];
        this.originatingBusinessUnit = (String)queryResult[3];
        this.measurementReq = (String)queryResult[4];
        this.specMin = (BigDecimal)queryResult[5];
        this.specMax = (BigDecimal)queryResult[6];
        this.target = (BigDecimal)queryResult[7];
        this.planCode = (String)queryResult[8];
        if (queryResult[9] != null) {
            this.percentQty = ((BigDecimal) queryResult[9]).longValueExact();
        }
        if (queryResult[10] != null) {
            this.instMtsn = ((BigDecimal) queryResult[10]).longValueExact();
        }
        this.skillLevel = (String)queryResult[11];
        if (queryResult[12] != null) {
            this.attachmentGrp = ((BigDecimal) queryResult[12]).longValueExact();
        }
        this.measurementType = (String)queryResult[13];
        this.toleranceType = (String)queryResult[14];
        this.preloadQtyType = (String)queryResult[15];
        if (queryResult[16] != null) {
            this.numberRowsPerPiece = ((BigDecimal) queryResult[16]).longValueExact();
        }
        if (queryResult[17] != null) {
            this.attachmentGrpViewable = ((BigDecimal) queryResult[17]).longValueExact();
        }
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

    public String getOriginatingBusinessUnit() {
        return originatingBusinessUnit;
    }

    public void setOriginatingBusinessUnit(String originatingBusinessUnit) {
        this.originatingBusinessUnit = originatingBusinessUnit;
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
