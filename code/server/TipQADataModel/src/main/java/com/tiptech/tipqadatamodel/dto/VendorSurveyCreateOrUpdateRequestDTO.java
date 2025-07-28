// LINT_TAG D3F16A22B9F9C121C4CB2550DDFFAB2D710A14FA68B603574CB8E4D79D16ACB9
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
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date surveyLast;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date surveyNext;
    private String surveyType;
    private String surveyReq;
    private String surveyBy;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date sfollowDue;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date sfollowDone;
    private String appClass;
    private String certificationFlag;
    private Long amsn;
    private BigDecimal pcntMaxWeighted;
    private BigDecimal pcntPassed;
    private Long surveyMtsn;
    private long attachmentGrp;
    private String skipLotUseSupplier;
    private String comments;
    private boolean manageSupplierBySiteCode;
    private String defaultBusinessUnitSiteCode;
    private String srCategory;
    private boolean acceptWarning;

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

    public Date getSfollowDue() {
        return this.sfollowDue;
    }

    public void setSfollowDue(Date SFollowDue) {
        this.sfollowDue = SFollowDue;
    }

    public Date getSfollowDone() {
        return this.sfollowDone;
    }

    public void setSfollowDone(Date SFollowDone) {
        this.sfollowDone = SFollowDone;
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

    public boolean isManageSupplierBySiteCode() {
        return manageSupplierBySiteCode;
    }

    public void setManageSupplierBySiteCode(boolean manageSupplierBySiteCode) {
        this.manageSupplierBySiteCode = manageSupplierBySiteCode;
    }

    public String getDefaultBusinessUnitSiteCode() {
        return defaultBusinessUnitSiteCode;
    }

    public void setDefaultBusinessUnitSiteCode(String defaultBusinessUnitSiteCode) {
        this.defaultBusinessUnitSiteCode = defaultBusinessUnitSiteCode;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }

    public boolean isAcceptWarning() {
        return acceptWarning;
    }

    public void setAcceptWarning(boolean acceptWarning) {
        this.acceptWarning = acceptWarning;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if ("T".equalsIgnoreCase(this.getIsSmUpdating()) && this.getBusinessUnit() == null && this.getSiteCode() == null && this.getSupplier() == null) {
            String message = "Vendor Survey request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nSite Code : " + getSiteCode()
                    + ":\nSupplier : " + getSupplier();
            throw new IllegalArgumentException(message);
        } else if ("T".equalsIgnoreCase(this.getIsSmCreating()) && this.getBusinessUnit() == null || this.getSiteCode() == null || this.getSupplier() == null) {
            String message = "Vendor Survey Create request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nSite Code : " + getSiteCode()
                    + ":\nSupplier : " + getSupplier();
            throw new IllegalArgumentException(message);
        } else if ("F".equalsIgnoreCase(this.getIsSmCreating()) && "F".equalsIgnoreCase(this.getIsSmUpdating()) || 
                this.getIsSmCreating() == null && this.getIsSmUpdating() == null) {
            String message = "Vendor Survey Create/Update request expects a value for the following : \nReceived the values :\nIsSmCreating : " + getIsSmCreating()
                    + ":\nIsSmCreating : " + getIsSmCreating();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "VendorSurveyCreateOrUpdateRequestDTO{" + "loginId=" + loginId + ", isSmCreating=" + isSmCreating + ", isSmUpdating=" + isSmUpdating + ", isCommentsRevised=" + isCommentsRevised + ", GVendorSurveyPk=" + GVendorSurveyPk + ", supplier=" + supplier + ", siteCode=" + siteCode + ", businessUnit=" + businessUnit + ", surveyLast=" + surveyLast + ", surveyNext=" + surveyNext + ", surveyType=" + surveyType + ", surveyReq=" + surveyReq + ", surveyBy=" + surveyBy + ", sfollowDue=" + sfollowDue + ", sfollowDone=" + sfollowDone + ", appClass=" + appClass + ", certificationFlag=" + certificationFlag + ", amsn=" + amsn + ", pcntMaxWeighted=" + pcntMaxWeighted + ", pcntPassed=" + pcntPassed + ", surveyMtsn=" + surveyMtsn + ", attachmentGrp=" + attachmentGrp + ", skipLotUseSupplier=" + skipLotUseSupplier + ", comments=" + comments + '}';
    }

}
