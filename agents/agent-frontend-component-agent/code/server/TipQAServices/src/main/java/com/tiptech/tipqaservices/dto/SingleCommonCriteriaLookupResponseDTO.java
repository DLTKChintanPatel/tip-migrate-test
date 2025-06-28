//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SingleCommonCriteriaLookupDTO;
import java.math.BigDecimal;

public class SingleCommonCriteriaLookupResponseDTO extends BaseDTO{
    
    private String critCode;
    private Long critRev;
    private String critDesc;
    private String originatingBusinessUnit;
    private Boolean measurementRequired;
    private BigDecimal specMin;
    private BigDecimal specMax;
    private BigDecimal target;
    private Long instructionsMTSN;
    private String skillLevel;
    private Long attachmentGrp;
    private String measurementType;
    private String toleranceType;
    private String preloadQtyType;
    private Long numberRowsPerPiece;
    private Long attachmentGrpViewable;
    private Long sampleSize;

    public SingleCommonCriteriaLookupResponseDTO(){}
    
    public SingleCommonCriteriaLookupResponseDTO(SingleCommonCriteriaLookupDTO singleCriteria, BigDecimal sampleSizeIn) throws Exception{
        setMessage(singleCriteria.getMessage());
        this.critCode = singleCriteria.getCritCode();
        this.critRev = singleCriteria.getCritRev();
        this.critDesc = singleCriteria.getCritDesc();
        this.originatingBusinessUnit = singleCriteria.getOriginatingBusinessUnit();
        this.measurementRequired = ("T".equals(singleCriteria.getMeasurementReq()));
        this.specMin = singleCriteria.getSpecMin();
        this.specMax = singleCriteria.getSpecMax();
        this.target = singleCriteria.getTarget();
        this.instructionsMTSN = singleCriteria.getInstMtsn();
        this.skillLevel = singleCriteria.getSkillLevel();
        this.attachmentGrp = singleCriteria.getAttachmentGrp();
        this.measurementType = singleCriteria.getMeasurementType();
        this.toleranceType = singleCriteria.getToleranceType();
        this.preloadQtyType = singleCriteria.getPreloadQtyType();
        this.numberRowsPerPiece = singleCriteria.getNumberRowsPerPiece();
        this.attachmentGrpViewable = singleCriteria.getAttachmentGrpViewable();
        this.sampleSize = sampleSizeIn.longValue();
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

    public Boolean getMeasurementRequired() {
        return measurementRequired;
    }

    public void setMeasurementRequired(Boolean measurementRequired) {
        this.measurementRequired = measurementRequired;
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

    public Long getInstructionsMTSN() {
        return instructionsMTSN;
    }

    public void setInstructionsMTSN(Long instructionsMTSN) {
        this.instructionsMTSN = instructionsMTSN;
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

    public Long getSampleSize() {
        return sampleSize;
    }

    public void setSampleSize(Long sampleSize) {
        this.sampleSize = sampleSize;
    }
}
