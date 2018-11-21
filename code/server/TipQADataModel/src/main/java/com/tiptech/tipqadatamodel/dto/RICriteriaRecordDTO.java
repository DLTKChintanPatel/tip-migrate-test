// LINT_TAG E35A8A76515196F1F6B85D3049F50D75B6C787E74CE01D49C3A0C09BFBC37CFC
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

public class RICriteriaRecordDTO {

    private String critCode;
    private String critDesc;
    private String planCode;
    private String inspectionLevel;
    private BigDecimal aql;
    private BigDecimal sampleSize;
    private String critStatus;
    private String defectLocation;
    private String classification;
    private String measurementReq;
    private String skillLevel;
    private String componentPartNumber;
    private String referenceLocation;
    private String whoModified;
    private Date critDate;
    private Long critRev;
    private long instMtsn;
    private long attachmentGrp;
    private long attachmentGrpTemplate;
    private long attachmentGrpViewable;
    private long resultMtsn;
    private String resultText;
    private long riResultPk;

    //TODO: Following properties are taken from RI_RESULT table, need to verify if thats correct or not
    private String faiComplete;
    private String currentLevel;
    private BigDecimal passQty;
    private BigDecimal failQty;
    private String defectCode;
    private String critType;
    private String originatingBusinessUnit; // from criteria businessUnit
    private BigDecimal childNcsn; // confused as Nc Number
    private BigDecimal rejectQty; // confused: as "C"

    //TODO: Data Source unknown for the following properties
    private String loginId; // unknown
    private String componentPartDesc; // unknown
    private String ncStatus; // from nonconform via chileNcsn

    // fields added to list
    private String serialNum;
    private String piece;
    private BigDecimal measure;
    private BigDecimal specMin;
    private BigDecimal target;
    private BigDecimal specMax;
    private String units2;
    private Long minDecimalPrecision;
    private String measurementType;
    private String attribute;
    private String actionCode;
    private String findingCode;
    private Long riNumResultPk;
    private String numResultCritType;

    public RICriteriaRecordDTO() {
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getCritDesc() {
        return critDesc;
    }

    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }

    public String getPlanCode() {
        return planCode;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
    }

    public String getFaiComplete() {
        return faiComplete;
    }

    public void setFaiComplete(String faiComplete) {
        this.faiComplete = faiComplete;
    }

    public String getCurrentLevel() {
        return currentLevel;
    }

    public void setCurrentLevel(String currentLevel) {
        this.currentLevel = currentLevel;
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

    public BigDecimal getSampleSize() {
        return sampleSize;
    }

    public void setSampleSize(BigDecimal sampleSize) {
        this.sampleSize = sampleSize;
    }

    public BigDecimal getPassQty() {
        return passQty;
    }

    public void setPassQty(BigDecimal passQty) {
        this.passQty = passQty;
    }

    public BigDecimal getFailQty() {
        return failQty;
    }

    public void setFailQty(BigDecimal failQty) {
        this.failQty = failQty;
    }

    public String getCritStatus() {
        return critStatus;
    }

    public void setCritStatus(String critStatus) {
        this.critStatus = critStatus;
    }

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getClassification() {
        return classification;
    }

    public void setClassification(String classification) {
        this.classification = classification;
    }

    public String getMeasurementReq() {
        return measurementReq;
    }

    public void setMeasurementReq(String measurementReq) {
        this.measurementReq = measurementReq;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getComponentPartNumber() {
        return componentPartNumber;
    }

    public void setComponentPartNumber(String componentPartNumber) {
        this.componentPartNumber = componentPartNumber;
    }

    public String getReferenceLocation() {
        return referenceLocation;
    }

    public void setReferenceLocation(String referenceLocation) {
        this.referenceLocation = referenceLocation;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getCritDate() {
        return critDate;
    }

    public void setCritDate(Date critDate) {
        this.critDate = critDate;
    }

    public Long getCritRev() {
        return critRev;
    }

    public void setCritRev(Long critRev) {
        this.critRev = critRev;
    }

    public String getCritType() {
        return critType;
    }

    public void setCritType(String critType) {
        this.critType = critType;
    }

    public String getOriginatingBusinessUnit() {
        return originatingBusinessUnit;
    }

    public void setOriginatingBusinessUnit(String originatingBusinessUnit) {
        this.originatingBusinessUnit = originatingBusinessUnit;
    }

    public BigDecimal getChildNcsn() {
        return childNcsn;
    }

    public void setChildNcsn(BigDecimal childNcsn) {
        this.childNcsn = childNcsn;
    }

    public BigDecimal getRejectQty() {
        return rejectQty;
    }

    public void setRejectQty(BigDecimal rejectQty) {
        this.rejectQty = rejectQty;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getComponentPartDesc() {
        return componentPartDesc;
    }

    public void setComponentPartDesc(String componentPartDesc) {
        this.componentPartDesc = componentPartDesc;
    }

    public long getInstMtsn() {
        return instMtsn;
    }

    public void setInstMtsn(long instMtsn) {
        this.instMtsn = instMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public long getAttachmentGrpTemplate() {
        return attachmentGrpTemplate;
    }

    public void setAttachmentGrpTemplate(long attachmentGrpTemplate) {
        this.attachmentGrpTemplate = attachmentGrpTemplate;
    }

    public long getAttachmentGrpViewable() {
        return attachmentGrpViewable;
    }

    public void setAttachmentGrpViewable(long attachmentGrpViewable) {
        this.attachmentGrpViewable = attachmentGrpViewable;
    }

    public long getRiResultPk() {
        return riResultPk;
    }

    public void setRiResultPk(long riResultPk) {
        this.riResultPk = riResultPk;
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public String getPiece() {
        return piece;
    }

    public void setPiece(String piece) {
        this.piece = piece;
    }

    public BigDecimal getMeasure() {
        return measure;
    }

    public void setMeasure(BigDecimal measure) {
        this.measure = measure;
    }

    public BigDecimal getSpecMin() {
        return specMin;
    }

    public void setSpecMin(BigDecimal specMin) {
        this.specMin = specMin;
    }

    public BigDecimal getTarget() {
        return target;
    }

    public void setTarget(BigDecimal target) {
        this.target = target;
    }

    public BigDecimal getSpecMax() {
        return specMax;
    }

    public void setSpecMax(BigDecimal specMax) {
        this.specMax = specMax;
    }

    public String getUnits2() {
        return units2;
    }

    public void setUnits2(String units2) {
        this.units2 = units2;
    }

    public Long getMinDecimalPrecision() {
        return minDecimalPrecision;
    }

    public void setMinDecimalPrecision(Long minDecimalPrecision) {
        this.minDecimalPrecision = minDecimalPrecision;
    }

    public String getMeasurementType() {
        return measurementType;
    }

    public void setMeasurementType(String measurementType) {
        this.measurementType = measurementType;
    }

    public String getAttribute() {
        return attribute;
    }

    public void setAttribute(String attribute) {
        this.attribute = attribute;
    }

    public String getActionCode() {
        return actionCode;
    }

    public void setActionCode(String actionCode) {
        this.actionCode = actionCode;
    }

    public String getFindingCode() {
        return findingCode;
    }

    public void setFindingCode(String findingCode) {
        this.findingCode = findingCode;
    }

    public Long getRiNumResultPk() {
        return riNumResultPk;
    }

    public void setRiNumResultPk(Long riNumResultPk) {
        this.riNumResultPk = riNumResultPk;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNumResultCritType() {
        return numResultCritType;
    }

    public void setNumResultCritType(String numResultCritType) {
        this.numResultCritType = numResultCritType;
    }

    public long getResultMtsn() {
        return resultMtsn;
    }

    public void setResultMtsn(long resultMtsn) {
        this.resultMtsn = resultMtsn;
    }

    public String getResultText() {
        return resultText;
    }

    public void setResultText(String resultText) {
        this.resultText = resultText;
    }

}
