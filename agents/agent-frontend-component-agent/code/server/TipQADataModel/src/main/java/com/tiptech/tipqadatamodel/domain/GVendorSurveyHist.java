// LINT_TAG 9A4A56B99FC670DA356A774D0371EE608CB5E4308263048AADD6AB73EA82F15D
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class GVendorSurveyHist extends DomainBase {
    private long GVendorSurveyHistPk;
    private long supplierRevision;
    private long GVendorSurveyPk;
    private String supplier;
    private String siteCode;
    private String businessUnit;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date surveyLast;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date surveyNext;
    private String surveyType;
    private String surveyReq;
    private String surveyBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date sfollowDue;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date sfollowDone;
    private String appClass;
    private String certificationFlag;
    private Long amsn;
    private BigDecimal pcntMaxWeighted;
    private BigDecimal pcntPassed;
    private Long surveyMtsn;
    private long attachmentGrp;
    private String skipLotUseSupplier;
    private String RStatus;

    public GVendorSurveyHist() {}
    public GVendorSurveyHist(Object [] item) {
        int index = 0;
        this.setSupplier((String) item[index++]);
        this.setSiteCode((String) item[index++]);
        this.setBusinessUnit((String) item[index++]);
        this.setSurveyLast((Date) item[index++]);
        this.setSurveyNext((Date) item[index++]);
        this.setSurveyType((String) item[index++]);
        this.setSurveyReq((String) item[index++]);
        this.setSurveyBy((String) item[index++]);
        this.setSfollowDue((Date) item[index++]);
        this.setSfollowDone((Date) item[index++]);
        this.setAppClass((String) item[index++]);
        this.setCertificationFlag((String) item[index++]);
        this.setAmsn((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setPcntMaxWeighted(( item[index] != null ) ? ( (BigDecimal) item[index] ) : null);
        index++;
        this.setPcntPassed(( item[index] != null ) ? ( (BigDecimal) item[index] ) : null);
        index++;
        this.setSurveyMtsn((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setAttachmentGrp((item[index] != null) ? ((BigDecimal) item[index]).longValue() : 0);
        index++;
        this.setSkipLotUseSupplier((String) item[index++]);
        this.setRStatus((String) item[index++]);
        this.setSupplierRevision((item[index] != null) ? ((BigDecimal) item[index]).longValue() : 0);
        index++;
        this.setGVendorSurveyPk((item[index] != null) ? ((BigDecimal) item[index]).longValue() : 0);
        index++;
        this.setGVendorSurveyHistPk((item[index] != null) ? ((BigDecimal) item[index]).longValue() : 0);
    }

    public long getGVendorSurveyHistPk() {
        return GVendorSurveyHistPk;
    }

    public void setGVendorSurveyHistPk(long GVendorSurveyHistPk) {
        this.GVendorSurveyHistPk = GVendorSurveyHistPk;
    }

    public long getSupplierRevision() {
        return supplierRevision;
    }

    public void setSupplierRevision(long supplierRevision) {
        this.supplierRevision = supplierRevision;
    }

    public long getGVendorSurveyPk() {
        return GVendorSurveyPk;
    }

    public void setGVendorSurveyPk(long GVendorSurveyPk) {
        this.GVendorSurveyPk = GVendorSurveyPk;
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getSurveyLast() {
        return surveyLast;
    }

    public void setSurveyLast(Date surveyLast) {
        this.surveyLast = surveyLast;
    }

    public Date getSurveyNext() {
        return surveyNext;
    }

    public void setSurveyNext(Date surveyNext) {
        this.surveyNext = surveyNext;
    }

    public String getSurveyType() {
        return surveyType;
    }

    public void setSurveyType(String surveyType) {
        this.surveyType = surveyType;
    }

    public String getSurveyReq() {
        return surveyReq;
    }

    public void setSurveyReq(String surveyReq) {
        this.surveyReq = surveyReq;
    }

    public String getSurveyBy() {
        return surveyBy;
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
        return appClass;
    }

    public void setAppClass(String appClass) {
        this.appClass = appClass;
    }

    public String getCertificationFlag() {
        return certificationFlag;
    }

    public void setCertificationFlag(String certificationFlag) {
        this.certificationFlag = certificationFlag;
    }

    public Long getAmsn() {
        return amsn;
    }

    public void setAmsn(Long amsn) {
        this.amsn = amsn;
    }

    public BigDecimal getPcntMaxWeighted() {
        return pcntMaxWeighted;
    }

    public void setPcntMaxWeighted(BigDecimal pcntMaxWeighted) {
        this.pcntMaxWeighted = pcntMaxWeighted;
    }

    public BigDecimal getPcntPassed() {
        return pcntPassed;
    }

    public void setPcntPassed(BigDecimal pcntPassed) {
        this.pcntPassed = pcntPassed;
    }

    public Long getSurveyMtsn() {
        return surveyMtsn;
    }

    public void setSurveyMtsn(Long surveyMtsn) {
        this.surveyMtsn = surveyMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getSkipLotUseSupplier() {
        return skipLotUseSupplier;
    }

    public void setSkipLotUseSupplier(String skipLotUseSupplier) {
        this.skipLotUseSupplier = skipLotUseSupplier;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
}
