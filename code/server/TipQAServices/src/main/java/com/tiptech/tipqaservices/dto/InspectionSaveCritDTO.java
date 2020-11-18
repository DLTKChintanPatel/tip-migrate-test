// LINT_TAG 51F58F3CDF4C61A0BD4807BA563DDC3C6A59B48FB6F7191AE83FEC8B15FDF015
package com.tiptech.tipqaservices.dto;

//import java.math.BigDecimal;
import com.tiptech.tipqadatamodel.dto.InspectionCriteriaDTO;

//import java.util.Date;
public class InspectionSaveCritDTO extends InspectionCriteriaDTO {

    private boolean isNewCriteriaRow;
    private boolean isNewMeasurement;
    private boolean isTextRevised;
    private boolean isBlankInstRevised;
    private boolean isSuppressedCriteriaClearing;
    private boolean newBlankCriteria;
//    private long critSN;
//    private String critCode;
//    private String critType;
//    private long critRev;
//    private String blankCritDesc;
//    private String businessUnit;
//    private String originatingBusinessUnit;
//    //private long revision;
//    private String loginID;
//    private String skillLevel;
//    private Long sampleSize;    
//    private String preloadQtyType;
//    private Long numberRowsPerPiece;
//    private long passQty;
//    private long failQty;
//    private String operationStatus;
//    private String defectCode;
//    private String result;
//    private long resultMtsn;
//    private long blankInstructionsMTSN;
//    private String blankInstructions;
//    private Date revisionDate;
//    private long critGroupOrder;
//    private long critCodeOrder;
//    private long attachmentGrp;
//    private String internalCritType;
//    private long resultAttachmentGrp;
//    private long rowOrder;
//    private long numResultSn;
//    private String serialNumber;
//    private String piece;
//    private BigDecimal measure;
//    private String attribute;
//    private String measurementType;
//    private String whoModified;
//    private Date dateModified;

    //fields for validation 
    private boolean hasBeenOverridden;
    private String overrideComments;
    private Long overrideAttachmentGrp;
    private String whoApprovedOverride;

    public InspectionSaveCritDTO() {
    }

    public boolean isHasBeenOverridden() {
        return hasBeenOverridden;
    }

    public void setHasBeenOverridden(boolean hasBeenOverridden) {
        this.hasBeenOverridden = hasBeenOverridden;
    }

    public String getOverrideComments() {
        return overrideComments;
    }

    public void setOverrideComments(String overrideComments) {
        this.overrideComments = overrideComments;
    }

    public Long getOverrideAttachmentGrp() {
        return overrideAttachmentGrp;
    }

    public void setOverrideAttachmentGrp(Long overrideAttachmentGrp) {
        this.overrideAttachmentGrp = overrideAttachmentGrp;
    }

    public String getWhoApprovedOverride() {
        return whoApprovedOverride;
    }

    public void setWhoApprovedOverride(String whoApprovedOverride) {
        this.whoApprovedOverride = whoApprovedOverride;
    }

    public boolean isIsNewCriteriaRow() {
        return isNewCriteriaRow;
    }

    public void setIsNewCriteriaRow(boolean isNewCriteriaRow) {
        this.isNewCriteriaRow = isNewCriteriaRow;
    }

    public boolean isIsNewMeasurement() {
        return isNewMeasurement;
    }

    public void setIsNewMeasurement(boolean isNewMeasurement) {
        this.isNewMeasurement = isNewMeasurement;
    }

    public boolean isIsTextRevised() {
        return isTextRevised;
    }

    public void setIsTextRevised(boolean isTextRevised) {
        this.isTextRevised = isTextRevised;
    }

    public boolean isIsBlankInstRevised() {
        return isBlankInstRevised;
    }

    public void setIsBlankInstRevised(boolean isBlankInstRevised) {
        this.isBlankInstRevised = isBlankInstRevised;
    }

    public boolean isIsSuppressedCriteriaClearing() {
        return isSuppressedCriteriaClearing;
    }

    public void setIsSuppressedCriteriaClearing(boolean isSuppressedCriteriaClearing) {
        this.isSuppressedCriteriaClearing = isSuppressedCriteriaClearing;
    }

    public boolean isNewBlankCriteria() {
        return newBlankCriteria;
    }

    public void setNewBlankCriteria(boolean newBlankCriteria) {
        this.newBlankCriteria = newBlankCriteria;
    }
//    public long getCritSN() {
//        return critSN;
//    }
//
//    public void setCritSN(long critSN) {
//        this.critSN = critSN;
//    }
//
//    public String getCritCode() {
//        return critCode;
//    }
//
//    public void setCritCode(String critCode) {
//        this.critCode = critCode;
//    }
//
//    public String getCritType() {
//        return critType;
//    }
//
//    public void setCritType(String critType) {
//        this.critType = critType;
//    }
//
//    public long getCritRev() {
//        return critRev;
//    }
//
//    public void setCritRev(long critRev) {
//        this.critRev = critRev;
//    }
//
//    public String getBlankCritDesc() {
//        return blankCritDesc;
//    }
//
//    public void setBlankCritDesc(String blankCritDesc) {
//        this.blankCritDesc = blankCritDesc;
//    }
//
//    public String getBusinessUnit() {
//        return businessUnit;
//    }
//
//    public void setBusinessUnit(String businessUnit) {
//        this.businessUnit = businessUnit;
//    }
//
//    public String getOriginatingBusinessUnit() {
//        return originatingBusinessUnit;
//    }
//
//    public void setOriginatingBusinessUnit(String originatingBusinessUnit) {
//        this.originatingBusinessUnit = originatingBusinessUnit;
//    }
//
////    public long getRevision() {
////        return revision;
////    }
////
////    public void setRevision(long revision) {
////        this.revision = revision;
////    }
//
//    public String getLoginID() {
//        return loginID;
//    }
//
//    public void setLoginID(String loginID) {
//        this.loginID = loginID;
//    }
//
//    public String getSkillLevel() {
//        return skillLevel;
//    }
//
//    public void setSkillLevel(String skillLevel) {
//        this.skillLevel = skillLevel;
//    }
//
//    public long getPassQty() {
//        return passQty;
//    }
//
//    public void setPassQty(long passQty) {
//        this.passQty = passQty;
//    }
//
//    public long getFailQty() {
//        return failQty;
//    }
//
//    public void setFailQty(long failQty) {
//        this.failQty = failQty;
//    }
//
//    public String getOperationStatus() {
//        return operationStatus;
//    }
//
//    public void setOperationStatus(String operationStatus) {
//        this.operationStatus = operationStatus;
//    }
//
//    public String getDefectCode() {
//        return defectCode;
//    }
//
//    public void setDefectCode(String defectCode) {
//        this.defectCode = defectCode;
//    }
//
//    public String getResult() {
//        return result;
//    }
//
//    public void setResult(String result) {
//        this.result = result;
//    }
//
//    public long getResultMtsn() {
//        return resultMtsn;
//    }
//
//    public void setResultMtsn(long resultMtsn) {
//        this.resultMtsn = resultMtsn;
//    }
//
//    public long getBlankInstructionsMTSN() {
//        return blankInstructionsMTSN;
//    }
//
//    public void setBlankInstructionsMTSN(long blankInstructionsMTSN) {
//        this.blankInstructionsMTSN = blankInstructionsMTSN;
//    }
//
//    public String getBlankInstructions() {
//        return blankInstructions;
//    }
//
//    public void setBlankInstructions(String blankInstructions) {
//        this.blankInstructions = blankInstructions;
//    }
//
//    public Date getRevisionDate() {
//        return revisionDate;
//    }
//
//    public void setRevisionDate(Date revisionDate) {
//        this.revisionDate = revisionDate;
//    }
//
//    public long getCritGroupOrder() {
//        return critGroupOrder;
//    }
//
//    public void setCritGroupOrder(long critGroupOrder) {
//        this.critGroupOrder = critGroupOrder;
//    }
//
//    public long getCritCodeOrder() {
//        return critCodeOrder;
//    }
//
//    public void setCritCodeOrder(long critCodeOrder) {
//        this.critCodeOrder = critCodeOrder;
//    }
//
//    public long getAttachmentGrp() {
//        return attachmentGrp;
//    }
//
//    public void setAttachmentGrp(long attachmentGrp) {
//        this.attachmentGrp = attachmentGrp;
//    }
//
//    public String getInternalCritType() {
//        return internalCritType;
//    }
//
//    public void setInternalCritType(String internalCritType) {
//        this.internalCritType = internalCritType;
//    }
//
//    public long getResultAttachmentGrp() {
//        return resultAttachmentGrp;
//    }
//
//    public void setResultAttachmentGrp(long resultAttachmentGrp) {
//        this.resultAttachmentGrp = resultAttachmentGrp;
//    }
//
//    public long getRowOrder() {
//        return rowOrder;
//    }
//
//    public void setRowOrder(long rowOrder) {
//        this.rowOrder = rowOrder;
//    }
//
//    public long getNumResultSn() {
//        return numResultSn;
//    }
//
//    public void setNumResultSn(long numResultSn) {
//        this.numResultSn = numResultSn;
//    }
//
//    public String getSerialNumber() {
//        return serialNumber;
//    }
//
//    public void setSerialNumber(String serialNumber) {
//        this.serialNumber = serialNumber;
//    }
//
//    public String getPiece() {
//        return piece;
//    }
//
//    public void setPiece(String piece) {
//        this.piece = piece;
//    }
//
//    public BigDecimal getMeasure() {
//        return measure;
//    }
//
//    public void setMeasure(BigDecimal measure) {
//        this.measure = measure;
//    }
//
//    public String getAttribute() {
//        return attribute;
//    }
//
//    public void setAttribute(String attribute) {
//        this.attribute = attribute;
//    }
//
//    public String getWhoModified() {
//        return whoModified;
//    }
//
//    public void setWhoModified(String whoModified) {
//        this.whoModified = whoModified;
//    }
//
//    public Date getDateModified() {
//        return dateModified;
//    }
//
//    public void setDateModified(Date dateModified) {
//        this.dateModified = dateModified;
//    }
//    
//    public String getMeasurementType() {
//        return measurementType;
//    }
//
//    public void setMeasurementType(String measurementType) {
//        this.measurementType = measurementType;
//    }    
//
//    public Long getSampleSize() {
//        return sampleSize;
//    }
//
//    public void setSampleSize(Long sampleSize) {
//        this.sampleSize = sampleSize;
//    }
//
//    public String getPreloadQtyType() {
//        return preloadQtyType;
//    }
//
//    public void setPreloadQtyType(String preloadQtyType) {
//        this.preloadQtyType = preloadQtyType;
//    }
//
//    public Long getNumberRowsPerPiece() {
//        return numberRowsPerPiece;
//    }
//
//    public void setNumberRowsPerPiece(Long numberRowsPerPiece) {
//        this.numberRowsPerPiece = numberRowsPerPiece;
//    }
}
