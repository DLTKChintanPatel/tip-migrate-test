package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author jmc
 */
public class VendorSurveyCreateOrUpdateRequestDTO {

    private String loginId;
    private String isSmCreating;
    private String isSmUpdating;
    private String isCommentsRevised;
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
     private String surveyType;
     private String surveyReq;
     private String surveyBy;
     @JsonSerialize(using=JsonDateSerializer.class)
     @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date SFollowDue;
     @JsonSerialize(using=JsonDateSerializer.class)
     @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date SFollowDone;
     private String appClass;
     private String certificationFlag;
     private Long amsn;
     private BigDecimal pcntMaxWeighted;
     private BigDecimal pcntPassed;
     private Long surveyMtsn;
     private long attachmentGrp;
     private String skipLotUseSupplier;
     private String comments;

    public VendorSurveyCreateOrUpdateRequestDTO() {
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
    public Date getSFollowDue() {
        return this.SFollowDue;
    }
    
    public void setSFollowDue(Date SFollowDue) {
        this.SFollowDue = SFollowDue;
    }
    public Date getSFollowDone() {
        return this.SFollowDone;
    }
    
    public void setSFollowDone(Date SFollowDone) {
        this.SFollowDone = SFollowDone;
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

  public String getIsCommentsRevised() {
        return this.isCommentsRevised;
    }

    public void setIsCommentsRevised(String isCommentsRevised) {
        this.isCommentsRevised = isCommentsRevised;
    }

    public String getIsSmCreating() {
        return this.isSmCreating;
    }

    public void setIsSmCreating(String isSmCreating) {
        this.isSmCreating = isSmCreating;
    }

    public String getIsSmUpdating() {
        return isSmUpdating;
    }

    public void setIsSmUpdating(String isSmUpdating) {
        this.isSmUpdating = isSmUpdating;
    }

    public String getComments() {
        return this.comments;
    }
    
    public void setComments(String comments) {
        this.comments = comments;
    }
    

    
}