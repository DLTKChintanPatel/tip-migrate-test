// LINT_TAG 308E12C8B6256F3EC132E52925B3ADB12655AC1070FE92E2387EF037F2AEE05B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtStatus;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GtProcCalibResultsResponseDTO extends BaseDTO{
    private long gtsn;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date startDate;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date completeDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date calDueDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date nextCalDate;
    private String endLogin;
    private String supplier;
    private String siteCode;
    private String calComplete;
    private String pmComplete;
    private String cirtificateNumber;
    private BigDecimal calibrationCost;
    private String calibWithAdj;
    private String ncNumber;
    private String ncStatus;
    private String passOrFail;
    private Long calRecMtsn;
    private long attachmentGrp;
    private String startedBy;
    private String whoModified;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModified;
    private String calStatus;
    private long ncsn;
    private String toolNum;
    private Long frequency;
    private String frequencyType;
    private String toolStatus;
    private String locationCode;
    private GtMaster gtMasterRec;
    private List<GtStatus> statusList;
    private boolean critResultDescValidFailed;
    private List<String> critResultDescFailedCriteriaList;
    private String inspectorRemarksText;

    @JsonIgnore
    private List<MemoTextForReportDTO> inspectorRemarksContent;

    public GtProcCalibResultsResponseDTO() {}

    public GtProcCalibResultsResponseDTO(Object element[]) {
        this.frequency = element[0] != null ? ((Number)element[0]).longValue() : null;
        this.frequencyType = (String) element[1];
        this.toolStatus = (String) element[2];
        this.locationCode = (String) element[3];
        this.gtsn = element[4] != null ? ((Number)element[4]).longValue() : 0;
        this.startDate = (Date)element[5];
        this.completeDate = (Date)element[6];
        this.calDueDate = (Date) element[7];
        this.nextCalDate = (Date) element[8];
        this.endLogin = (String) element[9];
        this.supplier = (String) element[10];
        this.siteCode = (String) element[11];
        this.calComplete = (String) element[12];
        this.pmComplete = (String) element[13];
        this.cirtificateNumber = (String) element[14];
        this.calibrationCost =  element[15] != null ? (BigDecimal) element[15] : BigDecimal.ZERO;
        this.calibWithAdj = (String) element[16];
        this.ncsn = element[17] != null ? ((Number)element[17]).longValue() : 0;
//        this.ncStatus = (String) element[18];
        this.passOrFail = (String) element[18];
        this.calRecMtsn =  element[19] != null ? ((Number)element[19]).longValue() : null;
        this.attachmentGrp =  element[20] != null ? ((Number)element[20]).longValue() : 0;
        this.startedBy = (String) element[21];
        this.whoModified = (String) element[22];
        this.dateModified = (Date) element[23];
        this.calStatus = (String) element[24];
        this.toolNum = (String) element[25];
    }
    
    public long getGtsn() {
        return gtsn;
    }

    public void setGtsn(long gtsn) {
        this.gtsn = gtsn;
    }

    public Date getStartDate() {
        return startDate;
    }

    public void setStartDate(Date startDate) {
        this.startDate = startDate;
    }

    public Date getCompleteDate() {
        return completeDate;
    }

    public void setCompleteDate(Date completeDate) {
        this.completeDate = completeDate;
    }

    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    public Date getNextCalDate() {
        return nextCalDate;
    }

    public void setNextCalDate(Date nextCalDate) {
        this.nextCalDate = nextCalDate;
    }

    public String getEndLogin() {
        return endLogin;
    }

    public void setEndLogin(String endLogin) {
        this.endLogin = endLogin;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getCalComplete() {
        return calComplete;
    }

    public void setCalComplete(String calComplete) {
        this.calComplete = calComplete;
    }

    public String getPmComplete() {
        return pmComplete;
    }

    public void setPmComplete(String pmComplete) {
        this.pmComplete = pmComplete;
    }

    public String getCirtificateNumber() {
        return cirtificateNumber;
    }

    public void setCirtificateNumber(String cirtificateNumber) {
        this.cirtificateNumber = cirtificateNumber;
    }

    public BigDecimal getCalibrationCost() {
        return calibrationCost;
    }

    public void setCalibrationCost(BigDecimal calibrationCost) {
        this.calibrationCost = calibrationCost;
    }

    public String getCalibWithAdj() {
        return calibWithAdj;
    }

    public void setCalibWithAdj(String calibWithAdj) {
        this.calibWithAdj = calibWithAdj;
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getPassOrFail() {
        return passOrFail;
    }

    public void setPassOrFail(String passOrFail) {
        this.passOrFail = passOrFail;
    }

    public Long getCalRecMtsn() {
        return calRecMtsn;
    }

    public void setCalRecMtsn(Long calRecMtsn) {
        this.calRecMtsn = calRecMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getStartedBy() {
        return startedBy;
    }

    public void setStartedBy(String startedBy) {
        this.startedBy = startedBy;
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

    public String getCalStatus() {
        return calStatus;
    }

    public void setCalStatus(String calStatus) {
        this.calStatus = calStatus;
    }

    public Long getFrequency() {
        return frequency;
    }

    public void setFrequency(Long frequency) {
        this.frequency = frequency;
    }

    public String getFrequencyType() {
        return frequencyType;
    }

    public void setFrequencyType(String frequencyType) {
        this.frequencyType = frequencyType;
    }

    public String getToolStatus() {
        return toolStatus;
    }

    public void setToolStatus(String toolStatus) {
        this.toolStatus = toolStatus;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public GtMaster getGtMasterRec() {
        return gtMasterRec;
    }

    public void setGtMasterRec(GtMaster gtMasterRec) {
        this.gtMasterRec = gtMasterRec;
    }

    public List<GtStatus> getStatusList() {
        return statusList;
    }

    public void setStatusList(List<GtStatus> statusList) {
        this.statusList = statusList;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public boolean isCritResultDescValidFailed() {
        return critResultDescValidFailed;
    }

    public void setCritResultDescValidFailed(boolean critResultDescValidFailed) {
        this.critResultDescValidFailed = critResultDescValidFailed;
    }

    public List<String> getCritResultDescFailedCriteriaList() {
        return critResultDescFailedCriteriaList;
    }

    public void setCritResultDescFailedCriteriaList(List<String> critResultDescFailedCriteriaList) {
        this.critResultDescFailedCriteriaList = critResultDescFailedCriteriaList;
    }

    public String getInspectorRemarksText() {
        return inspectorRemarksText;
    }

    public void setInspectorRemarksText(String inspectorRemarksText) {
        this.inspectorRemarksText = inspectorRemarksText;
    }

    public List<MemoTextForReportDTO> getInspectorRemarksContent() {
        return inspectorRemarksContent;
    }

    public void setInspectorRemarksContent(List<MemoTextForReportDTO> inspectorRemarksContent) {
        this.inspectorRemarksContent = inspectorRemarksContent;
    }

    @Override
    public String toString() {
        return "GtProcCalibResultsResponseDTO{" + "gtsn=" + gtsn + ", startDate=" + startDate + ", completeDate=" + completeDate + ", calDueDate=" + calDueDate + ", nextCalDate=" + nextCalDate + ", endLogin=" + endLogin + ", supplier=" + supplier + ", siteCode=" + siteCode + ", calComplete=" + calComplete + ", pmComplete=" + pmComplete + ", cirtificateNumber=" + cirtificateNumber + ", calibrationCost=" + calibrationCost + ", calibWithAdj=" + calibWithAdj + ", ncNumber=" + ncNumber + ", ncStatus=" + ncStatus + ", passOrFail=" + passOrFail + ", calRecMtsn=" + calRecMtsn + ", attachmentGrp=" + attachmentGrp + ", startedBy=" + startedBy + ", whoModified=" + whoModified + ", dateModified=" + dateModified + ", calStatus=" + calStatus + ", ncsn=" + ncsn + ", toolNum=" + toolNum + ", frequency=" + frequency + ", frequencyType=" + frequencyType + ", toolStatus=" + toolStatus + ", locationCode=" + locationCode + ", gtMasterRec=" + gtMasterRec + ", statusList=" + statusList + '}';
    }
    
}
