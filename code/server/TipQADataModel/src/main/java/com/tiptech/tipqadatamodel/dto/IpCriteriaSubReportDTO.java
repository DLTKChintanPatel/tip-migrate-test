// LINT_TAG 7F0258FE9FD8AE4C101F19423D001AD7E0E5ACA755CE45BC5E9EDFA1F75F460A
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

public class IpCriteriaSubReportDTO {
    private String critCode;
    private Long critRev;
    private String defectCode;
    private String critDesc;
    private String defectLocation;
    private String causeCode;
    private String classification;
    private String skillLevel;
    private String referenceLocation;
    private Long sampleSize;
    private String planCode;
    private boolean measurementRequired;
    private Long passQty;
    private Long failQty;
    private String operationStatus;
    private BigDecimal aql;
    private BigDecimal rejectQty;
    private String whoModified;
    @JsonDeserialize(using = JsonDateDeserializer.class)
    @JsonSerialize(using = JsonDateSerializer.class)
    private Date dateModified;
    private Long revision;
    private String critType;
    private BigDecimal specMin;
    private BigDecimal specMax;
    private BigDecimal target;
    private String result;
    private String instructions;
    private List<String> attachmentList;
    private List<String> instAttachmentList;
    private List<IpMeasurementDetailSubReportDTO> ipMeasurementDetailRecords;

    @JsonIgnore
    private List<MemoTextForReportDTO> instructionsContent;
    @JsonIgnore
    private List<MemoTextForReportDTO> resultContent;

    public String getCritCode() {
        return critCode;
    }

    public Long getCritRev() {
        return critRev;
    }

    public String getDefectCode() {
        return defectCode;
    }

    public String getCritDesc() {
        return critDesc;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public String getCauseCode() {
        return causeCode;
    }

    public String getClassification() {
        return classification;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public String getReferenceLocation() {
        return referenceLocation;
    }

    public Long getSampleSize() {
        return sampleSize;
    }

    public String getPlanCode() {
        return planCode;
    }

    public boolean isMeasurementRequired() {
        return measurementRequired;
    }

    public Long getPassQty() {
        return passQty;
    }

    public Long getFailQty() {
        return failQty;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public BigDecimal getAql() {
        return aql;
    }

    public BigDecimal getRejectQty() {
        return rejectQty;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public Long getRevision() {
        return revision;
    }

    public String getCritType() {
        return critType;
    }

    public BigDecimal getSpecMin() {
        return specMin;
    }

    public BigDecimal getSpecMax() {
        return specMax;
    }

    public BigDecimal getTarget() {
        return target;
    }

    public String getResult() {
        return result;
    }

    public String getInstructions() {
        return instructions;
    }

    public List<String> getAttachmentList() {
        return attachmentList;
    }

    public List<IpMeasurementDetailSubReportDTO> getIpMeasurementDetailRecords() {
        return ipMeasurementDetailRecords;
    }
    
    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public void setCritRev(Long critRev) {
        this.critRev = critRev;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public void setCauseCode(String causeCode) {
        this.causeCode = causeCode;
    }

    public void setClassification(String classification) {
        this.classification = classification;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public void setReferenceLocation(String referenceLocation) {
        this.referenceLocation = referenceLocation;
    }

    public void setSampleSize(Long sampleSize) {
        this.sampleSize = sampleSize;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
    }

    public void setMeasurementRequired(boolean measurementRequired) {
        this.measurementRequired = measurementRequired;
    }

    public void setPassQty(Long passQty) {
        this.passQty = passQty;
    }

    public void setFailQty(Long failQty) {
        this.failQty = failQty;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public void setAql(BigDecimal aql) {
        this.aql = aql;
    }

    public void setRejectQty(BigDecimal rejectQty) {
        this.rejectQty = rejectQty;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public void setRevision(Long revision) {
        this.revision = revision;
    }

    public void setCritType(String critType) {
        this.critType = critType;
    }

    public void setSpecMin(BigDecimal specMin) {
        this.specMin = specMin;
    }

    public void setSpecMax(BigDecimal specMax) {
        this.specMax = specMax;
    }

    public void setTarget(BigDecimal target) {
        this.target = target;
    }

    public void setResult(String result) {
        this.result = result;
    }

    public void setInstructions(String instructions) {
        this.instructions = instructions;
    }

    public void setAttachmentList(List<String> attachmentList) {
        this.attachmentList = attachmentList;
    }

    public void setIpMeasurementDetailRecords(List<IpMeasurementDetailSubReportDTO> ipMeasurementDetailRecords) {
        this.ipMeasurementDetailRecords = ipMeasurementDetailRecords;
    }

    public List<String> getInstAttachmentList() {
        return instAttachmentList;
    }

    public void setInstAttachmentList(List<String> instAttachmentList) {
        this.instAttachmentList = instAttachmentList;
    }

    public List<MemoTextForReportDTO> getInstructionsContent() {
        return instructionsContent;
    }

    public void setInstructionsContent(List<MemoTextForReportDTO> instructionsContent) {
        this.instructionsContent = instructionsContent;
    }

    public List<MemoTextForReportDTO> getResultContent() {
        return resultContent;
    }

    public void setResultContent(List<MemoTextForReportDTO> resultContent) {
        this.resultContent = resultContent;
    }
}
