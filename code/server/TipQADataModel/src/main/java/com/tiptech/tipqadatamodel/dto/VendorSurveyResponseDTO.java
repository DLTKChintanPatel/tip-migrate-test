package com.tiptech.tipqadatamodel.dto;
// Generated Oct 27, 2015 7:59:27 AM by Hibernate Tools 4.3.1


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.GVendorSurvey;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

public class VendorSurveyResponseDTO {
    private long GVendorSurveyPk;
    private String supplier;
    private String siteCode;
    private String businessUnit;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date surveyLast;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date surveyNext;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date sfollowDue;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date sfollowDone;
    private String surveyType;
    private String surveyReq;
    private String surveyBy;
    private String appClass;
    private String certificationFlag;
    private Long amsn;
    private BigDecimal pcntMaxWeighted;
    private BigDecimal pcntPassed;
    private Long surveyMtsn;
    private long attachmentGrp;
    private String skipLotUseSupplier;
    private String message;

    public VendorSurveyResponseDTO() {
    }

    public VendorSurveyResponseDTO(GVendorSurvey gVendorSurvey ) {
        this.setAmsn(gVendorSurvey.getAmsn());
        this.setAppClass(gVendorSurvey.getAppClass());
        this.setGVendorSurveyPk(gVendorSurvey.getGVendorSurveyPk());
        this.setSupplier(gVendorSurvey.getSupplier()); 
        this.setSiteCode(gVendorSurvey.getSiteCode()); 
        this.setBusinessUnit(gVendorSurvey.getBusinessUnit());
        this.setSurveyLast(gVendorSurvey.getSurveyLast());
        this.setSurveyNext(gVendorSurvey.getSurveyNext());
        this.setSurveyType(gVendorSurvey.getSurveyType());
        this.setSurveyReq(gVendorSurvey.getSurveyReq());
        this.setSurveyBy(gVendorSurvey.getSurveyBy());
        this.setSfollowDue(gVendorSurvey.getSfollowDue());
        this.setSfollowDone(gVendorSurvey.getSfollowDone());
        this.setCertificationFlag(gVendorSurvey.getCertificationFlag());
        this.setPcntMaxWeighted(gVendorSurvey.getPcntMaxWeighted());
        this.setPcntPassed(gVendorSurvey.getPcntPassed());
        this.setSurveyMtsn(gVendorSurvey.getSurveyMtsn());
        this.setAttachmentGrp(gVendorSurvey.getAttachmentGrp());
        this.setSkipLotUseSupplier(gVendorSurvey.getSkipLotUseSupplier());
    }
    
    public long getGVendorSurveyPk() {
        return this.GVendorSurveyPk;
    }
    
    public void setGVendorSurveyPk(long GVendorSurveyPk) {
        this.GVendorSurveyPk = GVendorSurveyPk;
    }
    public String getSupplier() {
        return this.supplier;
    }
    
    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }
    public String getSiteCode() {
        return this.siteCode;
    }
    
    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public Date getSurveyLast() {
        return this.surveyLast;
    }
    
    public void setSurveyLast(Date surveyLast) {
        this.surveyLast = surveyLast;
    }
    public Date getSurveyNext() {
        return this.surveyNext;
    }
    
    public void setSurveyNext(Date surveyNext) {
        this.surveyNext = surveyNext;
    }
    public String getSurveyType() {
        return this.surveyType;
    }
    
    public void setSurveyType(String surveyType) {
        this.surveyType = surveyType;
    }
    public String getSurveyReq() {
        return this.surveyReq;
    }
    
    public void setSurveyReq(String surveyReq) {
        this.surveyReq = surveyReq;
    }
    public String getSurveyBy() {
        return this.surveyBy;
    }
    
    public void setSurveyBy(String surveyBy) {
        this.surveyBy = surveyBy;
    }

    public Date getSfollowDue() {
        return sfollowDue;
    }

    public void setSfollowDue(Date sfollowDue) {
        this.sfollowDue = sfollowDue;
    }

    public Date getSfollowDone() {
        return sfollowDone;
    }

    public void setSfollowDone(Date sfollowDone) {
        this.sfollowDone = sfollowDone;
    }

    public String getAppClass() {
        return this.appClass;
    }
    
    public void setAppClass(String appClass) {
        this.appClass = appClass;
    }
    public String getCertificationFlag() {
        return this.certificationFlag;
    }
    
    public void setCertificationFlag(String certificationFlag) {
        this.certificationFlag = certificationFlag;
    }
    public Long getAmsn() {
        return this.amsn;
    }
    
    public void setAmsn(Long amsn) {
        this.amsn = amsn;
    }
    public BigDecimal getPcntMaxWeighted() {
        return this.pcntMaxWeighted;
    }
    
    public void setPcntMaxWeighted(BigDecimal pcntMaxWeighted) {
        this.pcntMaxWeighted = pcntMaxWeighted;
    }
    public BigDecimal getPcntPassed() {
        return this.pcntPassed;
    }
    
    public void setPcntPassed(BigDecimal pcntPassed) {
        this.pcntPassed = pcntPassed;
    }
    public Long getSurveyMtsn() {
        return this.surveyMtsn;
    }
    
    public void setSurveyMtsn(Long surveyMtsn) {
        this.surveyMtsn = surveyMtsn;
    }
    public long getAttachmentGrp() {
        return this.attachmentGrp;
    }
    
    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getSkipLotUseSupplier() {
        return this.skipLotUseSupplier;
    }
    
    public void setSkipLotUseSupplier(String skipLotUseSupplier) {
        this.skipLotUseSupplier = skipLotUseSupplier;
    }
    public String getMessage() {
        return this.message;
    }
    
    public void setMessage(String message) {
        this.message = message;
    }
}