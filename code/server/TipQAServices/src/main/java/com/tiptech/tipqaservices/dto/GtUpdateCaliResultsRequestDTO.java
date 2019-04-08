/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class GtUpdateCaliResultsRequestDTO extends BaseRequestDTO{
    private long gtsn;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date startDate;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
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
    private Long calibrationCost;
    private String calibWithAdj;
    private String passOrFail;
    private Long calRecMtsn;
    private String remarkText;
    private String isRemarkRevised;
    private long attachmentGrp;
    private String startedBy;
    private String whoModified;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateModified;
    private String calStatus;
    private Long ncsn;
    private String toolNum;
    private String inspStatus;
    
    private Long frequency;
    private String frequencyType;
    private String toolStatus;
    private String locationCode;
    private boolean userAcceptedAllWarnings;
    private String gtType;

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

    public Long getCalibrationCost() {
        return calibrationCost;
    }

    public void setCalibrationCost(Long calibrationCost) {
        this.calibrationCost = calibrationCost;
    }

    public String getCalibWithAdj() {
        return calibWithAdj;
    }

    public void setCalibWithAdj(String calibWithAdj) {
        this.calibWithAdj = calibWithAdj;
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

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }   

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getInspStatus() {
        return inspStatus;
    }

    public void setInspStatus(String inspStatus) {
        this.inspStatus = inspStatus;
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

    public String getRemarkText() {
        return remarkText;
    }

    public void setRemarkText(String remarkText) {
        this.remarkText = remarkText;
    }

    public String getIsRemarkRevised() {
        return isRemarkRevised;
    }

    public void setIsRemarkRevised(String isRemarkRevised) {
        this.isRemarkRevised = isRemarkRevised;
    }

    public boolean isUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }

    public String getGtType() {
        return gtType;
    }

    public void setGtType(String gtType) {
        this.gtType = gtType;
    }
    
    
    
}
