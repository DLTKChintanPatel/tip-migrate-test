// LINT_TAG 93C6E7F616640EA73132529F63FF93A1CA9EDFD00D3543B85676DC6D49F7E07B

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

/**
 *
 * @author Anand
 */
public class RiFaiSaveUpdateDTO extends BaseDTO{
    
    private long riFirstArticlePk;
    private String partNumber;
    private String partRevision;
    private String VNumber;
    private String manufacturer;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date firstDate;
    private String forceFiOnNextR;
    private long riFirstArticleId;
    private String businessUnit;
    private long revision;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private String partType;
    private String faiType;
    private String reason;
    private Long risn;
    private String serialNum;
    private String reviewedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date reviewDate;
    private String faiOrgCode;
    private String poNumber;
    private String faiComplete;
    private String completedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateCompleted;
    private String hardCopy;
    private String reasonForReactivation;
    private String originatingBusinessUnit;
    private String siteCode;
    private Long faiScopeMtsn;
    private long faiScopeAttachGrp;
    private Long poLine;
    private String faiScope;
    private String isFaiScopeTextRevised;

    public long getRiFirstArticlePk() {
        return riFirstArticlePk;
    }

    public void setRiFirstArticlePk(long riFirstArticlePk) {
        this.riFirstArticlePk = riFirstArticlePk;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getVNumber() {
        return VNumber;
    }

    public void setVNumber(String VNumber) {
        this.VNumber = VNumber;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public Date getFirstDate() {
        return firstDate;
    }

    public void setFirstDate(Date firstDate) {
        this.firstDate = firstDate;
    }

    public String getForceFiOnNextR() {
        return forceFiOnNextR;
    }

    public void setForceFiOnNextR(String forceFiOnNextR) {
        this.forceFiOnNextR = forceFiOnNextR;
    }

    public long getRiFirstArticleId() {
        return riFirstArticleId;
    }

    public void setRiFirstArticleId(long riFirstArticleId) {
        this.riFirstArticleId = riFirstArticleId;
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

    public String getPartType() {
        return partType;
    }

    public void setPartType(String partType) {
        this.partType = partType;
    }

    public String getFaiType() {
        return faiType;
    }

    public void setFaiType(String faiType) {
        this.faiType = faiType;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public String getReviewedBy() {
        return reviewedBy;
    }

    public void setReviewedBy(String reviewedBy) {
        this.reviewedBy = reviewedBy;
    }

    public Date getReviewDate() {
        return reviewDate;
    }

    public void setReviewDate(Date reviewDate) {
        this.reviewDate = reviewDate;
    }

    public String getFaiOrgCode() {
        return faiOrgCode;
    }

    public void setFaiOrgCode(String faiOrgCode) {
        this.faiOrgCode = faiOrgCode;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public String getFaiComplete() {
        return faiComplete;
    }

    public void setFaiComplete(String faiComplete) {
        this.faiComplete = faiComplete;
    }

    public String getCompletedBy() {
        return completedBy;
    }

    public void setCompletedBy(String completedBy) {
        this.completedBy = completedBy;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public String getHardCopy() {
        return hardCopy;
    }

    public void setHardCopy(String hardCopy) {
        this.hardCopy = hardCopy;
    }

    public String getReasonForReactivation() {
        return reasonForReactivation;
    }

    public void setReasonForReactivation(String reasonForReactivation) {
        this.reasonForReactivation = reasonForReactivation;
    }

    public String getOriginatingBusinessUnit() {
        return originatingBusinessUnit;
    }

    public void setOriginatingBusinessUnit(String originatingBusinessUnit) {
        this.originatingBusinessUnit = originatingBusinessUnit;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public Long getFaiScopeMtsn() {
        return faiScopeMtsn;
    }

    public void setFaiScopeMtsn(Long faiScopeMtsn) {
        this.faiScopeMtsn = faiScopeMtsn;
    }

    public long getFaiScopeAttachGrp() {
        return faiScopeAttachGrp;
    }

    public void setFaiScopeAttachGrp(long faiScopeAttachGrp) {
        this.faiScopeAttachGrp = faiScopeAttachGrp;
    }

    public Long getPoLine() {
        return poLine;
    }

    public void setPoLine(Long poLine) {
        this.poLine = poLine;
    }
    
    public String getFaiScope() {
        return faiScope;
    }

    public void setFaiScope(String faiScope) {
        this.faiScope = faiScope;
    }

    public String getIsFaiScopeTextRevised() {
        return isFaiScopeTextRevised;
    }

    public void setIsFaiScopeTextRevised(String isFaiScopeTextRevised) {
        this.isFaiScopeTextRevised = isFaiScopeTextRevised;
    }
    
}
