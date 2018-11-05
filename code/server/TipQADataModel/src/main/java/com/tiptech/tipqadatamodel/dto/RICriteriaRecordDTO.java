// LINT_TAG 39349E65D21A58BE8E4786AA0219F60DDF226F4DDB8F4489B4EC51DDDB5A0C29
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
    private String critRev;
    
    //TODO: Following properties are taken from RI_RESULT table, need to verify if thats correct or not
    private String faiComplete;
    private String currentLevel;
    private BigDecimal passQty;
    private BigDecimal failQty;
    private String defectCode;
    private String critType;
    private String originatingBusinessUnit;
    
    
    //TODO: we have confusion about these properties, and also are taken from RI_RESULT table, need to verify if thats correct or not
    private BigDecimal childNcsn; // confused as Nc Number
    private BigDecimal rejectQty; // confused: as "C"
    
    //TODO: Data Source unknown for the following properties
    private String status; // unknown
    private String componentPartDesc; // unknown
    
    //TODO: Attachment Information missing, need to add those properties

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

    public String getCritRev() {
        return critRev;
    }

    public void setCritRev(String critRev) {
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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getComponentPartDesc() {
        return componentPartDesc;
    }

    public void setComponentPartDesc(String componentPartDesc) {
        this.componentPartDesc = componentPartDesc;
    }
    
    
}
