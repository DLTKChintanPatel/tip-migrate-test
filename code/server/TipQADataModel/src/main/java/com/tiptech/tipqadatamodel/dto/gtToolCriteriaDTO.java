// LINT_TAG 8A31460A5D15BEFD0A59E12941998C008EEC55C9D020B897402EFE474C18BDB8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

/**
 *
 * @author rs
 */
public class gtToolCriteriaDTO extends BaseDTO{
    
    // cal result
    private long gtCalResultPk;
    private long gtsn;
    private long critSn;
    private long critRev;
    private String passFail;
    private String beforeCal;
    private String afterCal;
    private String loginId;
    private String skillLevel;
    private String operationStatus;
    private Long calResultMtsn;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date revisionDate;
    private String critType;
    private Long critCodeOrder;
    private Long critGroupOrder;
    private String businessUnit;
    private long revision;
    private String isTextRevised;
    private String critCode;
    private long insertedCriteriaSn;
    private long resultAttachmentGrp;
    private long instAttachmentGrp;
    // num result
    private long gtNumResultPk;
    private long numResultSn;
    private BigDecimal measure;
    private String RStatus;
    private String piece;
    private String attribute;
    private String measurementType;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String actionCode;
    private String findingCode;
    private String critDesc;
    private BigDecimal specMin;
    private BigDecimal specMax;
    private BigDecimal target;
    private Long minimumDecimalPrecision;
    private String measurementReq;
    private String componentPartNumber;
    private String toolNumbersRequired;
    private Long minimumNumberToolsRequired;
    private String units2;
    private long rowOrder;
    private String passFailRequired;
    private BigDecimal negativeTolerance;
    private BigDecimal bilateralTolerance;
    private BigDecimal positiveTolerance;
    private String gdtPrimary;
    private String gdtDescription;
    private Long blankInstMtsn;
    private Long instructionMtsn;
    private String instructionText;
    private String resultText;
    private byte[] attachment;
    private long attachmentGrpViewable;
    private String preloadQtyType;
    private long sampleSize;
    private Long numberRowsPerPiece;
    private long attachmentGrpTemplate;
    private String toleranceType;

    @JsonIgnore
    private List<MemoTextForReportDTO> instructionContent;
    @JsonIgnore
    private List<MemoTextForReportDTO>resultContent;

    public gtToolCriteriaDTO(Object[] element) {
        this.gtsn = ((BigDecimal) element[0]).longValue();
        this.critSn = ((BigDecimal) element[1]).longValue();
        this.critRev = ((BigDecimal) element[2]).longValue();
        this.passFail = (String) element[3];
        this.beforeCal = (String) element[4];
        this.afterCal = (String) element[5];
        this.loginId = (String) element[6];
        this.skillLevel = (String) element[7];
        this.operationStatus = (String) element[8];
        if (element[9] != null) {
            this.calResultMtsn = ((BigDecimal) element[9]).longValue();
        }
        this.revisionDate = (Date) element[10];
        this.critType = (String) element[11];
        if (element[12] != null) {
            this.critCodeOrder = ((BigDecimal) element[12]).longValue();
        }
        if (element[13] != null) {
            this.critGroupOrder = ((BigDecimal) element[13]).longValue();
        }
        this.businessUnit = (String) element[14];
        this.revision = ((BigDecimal) element[15]).longValue();
        this.isTextRevised = (String) element[16];
        this.critCode = (String) element[17];
        this.insertedCriteriaSn = ((BigDecimal) element[18]).longValue();
        this.resultAttachmentGrp = ((BigDecimal) element[19]).longValue();
        this.gtCalResultPk = ((BigDecimal) element[20]).longValue();
        this.instAttachmentGrp = ((BigDecimal) element[21]).longValue();
        this.critDesc = (String) element[22];
        this.blankInstMtsn = ((BigDecimal) element[23]) != null ? ((BigDecimal) element[23]).longValue() : 0;
        // from gt_num_result, may be null
        if (element[24] != null) {
            this.numResultSn = ((BigDecimal) element[24]).longValue();
        }
        if (element[25] != null) {
            this.measure = (BigDecimal) element[25];
        }
        this.RStatus = (String) element[26];
        this.piece = (String) element[27];
        this.attribute = (String) element[28];
        this.measurementType = (String) element[29];
        this.whoModified = (String) element[30];
        if (element[31] != null) {
            this.dateModified = (Date) element[31];
        }
        this.actionCode = (String) element[32];
        this.findingCode = (String) element[33];
        if (element[34] != null) {
            this.gtNumResultPk = ((BigDecimal) element[34]).longValue();
        }
        this.rowOrder = ((BigDecimal) element[35]) != null ? ((BigDecimal) element[35]).longValue() : 0;
        if (!("S".equals(this.critType) || "D".equals(this.critType))) {
            this.toleranceType = (String) element[36];
        } else {
            this.toleranceType = (String) element[37];
        }
        this.target = ((BigDecimal) element[38]);
        this.specMax = ((BigDecimal) element[39]);
        this.specMin = ((BigDecimal) element[40]);
    }

    public gtToolCriteriaDTO() {
    }

    public Long getBlankInstMtsn() {
        return blankInstMtsn;
    }

    public void setBlankInstMtsn(Long blankInstMtsn) {
        this.blankInstMtsn = blankInstMtsn;
    }

    public String getPassFailRequired() {
        return passFailRequired;
    }

    public void setPassFailRequired(String passFailRequired) {
        this.passFailRequired = passFailRequired;
    }

    public long getAttachmentGrpViewable() {
        return attachmentGrpViewable;
    }

    public void setAttachmentGrpViewable(long attachmentGrpViewable) {
        this.attachmentGrpViewable = attachmentGrpViewable;
    }

    public byte[] getAttachment() {
        return attachment;
    }

    public void setAttachment(byte[] attachment) {
        this.attachment = attachment;
    }

    public long getRowOrder() {
        return rowOrder;
    }

    public void setRowOrder(long rowOrder) {
        this.rowOrder = rowOrder;
    }

    public Long getNumberRowsPerPiece() {
        return numberRowsPerPiece;
    }

    public void setNumberRowsPerPiece(Long numberRowsPerPiece) {
        this.numberRowsPerPiece = numberRowsPerPiece;
    }

    public long getSampleSize() {
        return sampleSize;
    }

    public void setSampleSize(long sampleSize) {
        this.sampleSize = sampleSize;
    }

    public String getPreloadQtyType() {
        return preloadQtyType;
    }

    public void setPreloadQtyType(String preloadQtyType) {
        this.preloadQtyType = preloadQtyType;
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

    public String getMeasurementReq() {
        return measurementReq;
    }

    public void setMeasurementReq(String measurementReq) {
        this.measurementReq = measurementReq;
    }

    public String getComponentPartNumber() {
        return componentPartNumber;
    }

    public void setComponentPartNumber(String componentPartNumber) {
        this.componentPartNumber = componentPartNumber;
    }

    public Long getMinimumNumberToolsRequired() {
        return minimumNumberToolsRequired;
    }

    public void setMinimumNumberToolsRequired(Long minimumNumberToolsRequired) {
        this.minimumNumberToolsRequired = minimumNumberToolsRequired;
    }

    public String getUnits2() {
        return units2;
    }

    public void setUnits2(String units2) {
        this.units2 = units2;
    }

    public Long getInstructionMtsn() {
        return instructionMtsn;
    }

    public void setInstructionMtsn(Long instructionMtsn) {
        this.instructionMtsn = instructionMtsn;
    }

    public String getInstructionText() {
        return instructionText;
    }

    public void setInstructionText(String instructionText) {
        this.instructionText = instructionText;
    }

    public String getResultText() {
        return resultText;
    }

    public void setResultText(String resultText) {
        this.resultText = resultText;
    }

    public String getCritDesc() {
        return critDesc;
    }

    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }

    public long getGtCalResultPk() {
        return gtCalResultPk;
    }

    public void setGtCalResultPk(long gtCalResultPk) {
        this.gtCalResultPk = gtCalResultPk;
    }

    public long getGtsn() {
        return gtsn;
    }

    public void setGtsn(long gtsn) {
        this.gtsn = gtsn;
    }

    public long getCritSn() {
        return critSn;
    }

    public void setCritSn(long critSn) {
        this.critSn = critSn;
    }

    public long getCritRev() {
        return critRev;
    }

    public void setCritRev(long critRev) {
        this.critRev = critRev;
    }

    public String getPassFail() {
        return passFail;
    }

    public void setPassFail(String passFail) {
        this.passFail = passFail;
    }

    public String getBeforeCal() {
        return beforeCal;
    }

    public void setBeforeCal(String beforeCal) {
        this.beforeCal = beforeCal;
    }

    public String getAfterCal() {
        return afterCal;
    }

    public void setAfterCal(String afterCal) {
        this.afterCal = afterCal;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public Long getCalResultMtsn() {
        return calResultMtsn;
    }

    public void setCalResultMtsn(Long calResultMtsn) {
        this.calResultMtsn = calResultMtsn;
    }

    public Date getRevisionDate() {
        return revisionDate;
    }

    public void setRevisionDate(Date revisionDate) {
        this.revisionDate = revisionDate;
    }

    public String getCritType() {
        return critType;
    }

    public void setCritType(String critType) {
        this.critType = critType;
    }

    public Long getCritCodeOrder() {
        return critCodeOrder;
    }

    public void setCritCodeOrder(Long critCodeOrder) {
        this.critCodeOrder = critCodeOrder;
    }

    public Long getCritGroupOrder() {
        return critGroupOrder;
    }

    public void setCritGroupOrder(Long critGroupOrder) {
        this.critGroupOrder = critGroupOrder;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getIsTextRevised() {
        return isTextRevised;
    }

    public void setIsTextRevised(String isTextRevised) {
        this.isTextRevised = isTextRevised;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public long getInsertedCriteriaSn() {
        return insertedCriteriaSn;
    }

    public void setInsertedCriteriaSn(long insertedCriteriaSn) {
        this.insertedCriteriaSn = insertedCriteriaSn;
    }

    public long getResultAttachmentGrp() {
        return resultAttachmentGrp;
    }

    public void setResultAttachmentGrp(long resultAttachmentGrp) {
        this.resultAttachmentGrp = resultAttachmentGrp;
    }

    public long getInstAttachmentGrp() {
        return instAttachmentGrp;
    }

    public void setInstAttachmentGrp(long instAttachmentGrp) {
        this.instAttachmentGrp = instAttachmentGrp;
    }

    public long getGtNumResultPk() {
        return gtNumResultPk;
    }

    public void setGtNumResultPk(long gtNumResultPk) {
        this.gtNumResultPk = gtNumResultPk;
    }

    public long getNumResultSn() {
        return numResultSn;
    }

    public void setNumResultSn(long numResultSn) {
        this.numResultSn = numResultSn;
    }

    public BigDecimal getMeasure() {
        return measure;
    }

    public void setMeasure(BigDecimal measure) {
        this.measure = measure;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getPiece() {
        return piece;
    }

    public void setPiece(String piece) {
        this.piece = piece;
    }

    public String getAttribute() {
        return attribute;
    }

    public void setAttribute(String attribute) {
        this.attribute = attribute;
    }

    public String getMeasurementType() {
        return measurementType;
    }

    public void setMeasurementType(String measurementType) {
        this.measurementType = measurementType;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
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

    public String getToolNumbersRequired() {
        return toolNumbersRequired;
    }

    public void setToolNumbersRequired(String toolNumbersRequired) {
        this.toolNumbersRequired = toolNumbersRequired;
    }

    public long getAttachmentGrpTemplate() {
        return attachmentGrpTemplate;
    }

    public void setAttachmentGrpTemplate(long attachmentGrpTemplate) {
        this.attachmentGrpTemplate = attachmentGrpTemplate;
    }

    public Long getMinimumDecimalPrecision() {
        return minimumDecimalPrecision;
    }

    public void setMinimumDecimalPrecision(Long minimumDecimalPrecision) {
        this.minimumDecimalPrecision = minimumDecimalPrecision;
    }

    public BigDecimal getNegativeTolerance() {
        return negativeTolerance;
    }

    public void setNegativeTolerance(BigDecimal negativeTolerance) {
        this.negativeTolerance = negativeTolerance;
    }

    public BigDecimal getBilateralTolerance() {
        return bilateralTolerance;
    }

    public void setBilateralTolerance(BigDecimal bilateralTolerance) {
        this.bilateralTolerance = bilateralTolerance;
    }

    public BigDecimal getPositiveTolerance() {
        return positiveTolerance;
    }

    public void setPositiveTolerance(BigDecimal positiveTolerance) {
        this.positiveTolerance = positiveTolerance;
    }

    public String getGdtPrimary() {
        return gdtPrimary;
    }

    public void setGdtPrimary(String gdtPrimary) {
        this.gdtPrimary = gdtPrimary;
    }

    public String getGdtDescription() {
        return gdtDescription;
    }

    public void setGdtDescription(String gdtDescription) {
        this.gdtDescription = gdtDescription;
    }

    public String getToleranceType() { return toleranceType; }

    public void setToleranceType(String toleranceType) { this.toleranceType = toleranceType; }

    public List<MemoTextForReportDTO> getInstructionContent() {
        return instructionContent;
    }

    public void setInstructionContent(List<MemoTextForReportDTO> instructionContent) {
        this.instructionContent = instructionContent;
    }

    public List<MemoTextForReportDTO> getResultContent() {
        return resultContent;
    }

    public void setResultContent(List<MemoTextForReportDTO> resultContent) {
        this.resultContent = resultContent;
    }
}
