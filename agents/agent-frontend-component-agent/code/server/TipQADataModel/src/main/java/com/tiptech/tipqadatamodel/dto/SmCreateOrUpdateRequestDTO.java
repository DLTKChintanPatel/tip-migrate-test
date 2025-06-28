// LINT_TAG F943DE3BBADD5CE7936BC8A5D8E645F578BF26A135FD45345FF7CF9BABC31A70
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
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
public class SmCreateOrUpdateRequestDTO {

    private String loginId;
    private String isSmCreating;
    private String isSmUpdating;
    private String isCommentsRevised;
    
    private String VNumber;
    private String VName;
    private String VStatus;
    private String MRP_Status;
    private String parentVNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date VLastRec;
    private BigDecimal poYrToDateAmt;
    private BigDecimal prevsYrPoTotalAmt;
    private String SrCategory;
    private String subtierType;
    private String appliesToFracas;
    private String toolMfgOnly;
    private String VType;
    private String businessUnit;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateLastLogin;
    private BigDecimal pymntYrToDateAmt;
    private Long supplierMtsn;
    private boolean isSupplierViewOnly;
    private String comments;
    private long attachmentGrp;
    private String RStatus;
    private String supplierStatus;
    private String fromHost;
    private boolean manageSupplierBySiteCode;
    private String defaultSiteCode;
    private BigDecimal VPercentGoal;
    private BigDecimal VNumberGoal;
    private boolean acceptWarning;
    private String calibrationSupplier;
    private String suppressEscalationEmail;

    public BigDecimal getVPercentGoal() {
        return VPercentGoal;
    }

    public void setVPercentGoal(BigDecimal VPercentGoal) {
        this.VPercentGoal = VPercentGoal;
    }

    public BigDecimal getVNumberGoal() {
        return VNumberGoal;
    }

    public void setVNumberGoal(BigDecimal VNumberGoal) {
        this.VNumberGoal = VNumberGoal;
    }


    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getVNumber() {
        return VNumber;
    }

    public void setVNumber(String VNumber) {
        this.VNumber = VNumber;
    }

    public String getVName() {
        return VName;
    }

    public void setVName(String VName) {
        this.VName = VName;
    }

    public String getVStatus() {
        return VStatus;
    }

    public void setVStatus(String VStatus) {
        this.VStatus = VStatus;
    }

    

    public String getParentVNumber() {
        return parentVNumber;
    }

    public void setParentVNumber(String parentVNumber) {
        this.parentVNumber = parentVNumber;
    }

    public Date getVLastRec() {
        return VLastRec;
    }

    public void setVLastRec(Date VLastRec) {
        this.VLastRec = VLastRec;
    }

    public BigDecimal getPoYrToDateAmt() {
        return poYrToDateAmt;
    }

    public void setPoYrToDateAmt(BigDecimal poYrToDateAmt) {
        this.poYrToDateAmt = poYrToDateAmt;
    }

    public BigDecimal getPrevsYrPoTotalAmt() {
        return prevsYrPoTotalAmt;
    }

    public void setPrevsYrPoTotalAmt(BigDecimal prevsYrPoTotalAmt) {
        this.prevsYrPoTotalAmt = prevsYrPoTotalAmt;
    }

    public String getVType() {
        return VType;
    }

    public void setVType(String VType) {
        this.VType = VType;
    }
    
    
    public String getMRP_Status() {
        return MRP_Status;
    }

    public void setMRP_Status(String MRP_Status) {
        this.MRP_Status = MRP_Status;
    }

    public String getAppliesToFracas() {
        return appliesToFracas;
    }

    public void setAppliesToFracas(String appliesToFracas) {
        this.appliesToFracas = appliesToFracas;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSrCategory() {
        return SrCategory;
    }

    public void setSrCategory(String SrCategory) {
        this.SrCategory = SrCategory;
    }
 
    public String getSubtierType() {
        return subtierType;
    }

    public void setSubtierType(String SubtierType) {
        this.subtierType = SubtierType;
    }

    public BigDecimal getPymntYrToDateAmt() {
        return pymntYrToDateAmt;
    }

    public void setPymntYrToDateAmt(BigDecimal pymntYrToDateAmt) {
        this.pymntYrToDateAmt = pymntYrToDateAmt;
    }


    public Long getSupplierMtsn() {
        return supplierMtsn;
    }

    public void setSupplierMtsn(Long supplierMtsn) {
        this.supplierMtsn = supplierMtsn;
    }
    
  public boolean getIsSupplierViewOnly() {
        return isSupplierViewOnly;
    }

    public void setIsSupplierViewOnly(boolean isSupplierViewOnly) {
        this.isSupplierViewOnly = isSupplierViewOnly;
    }

  public String getIsCommentsRevised() {
        return isCommentsRevised;
    }

    public void setIsCommentsRevised(String isCommentsRevised) {
        this.isCommentsRevised = isCommentsRevised;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public String getIsSmCreating() {
        return isSmCreating;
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

    public String getToolMfgOnly() {
        return toolMfgOnly;
    }

    public void setToolMfgOnly(String toolMfgOnly) {
        this.toolMfgOnly = toolMfgOnly;
    }

    public Date getDateLastLogin() {
        return dateLastLogin;
    }

    public void setDateLastLogin(Date dateLastLogin) {
        this.dateLastLogin = dateLastLogin;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getSupplierStatus() {
        return supplierStatus;
    }

    public void setSupplierStatus(String supplierStatus) {
        this.supplierStatus = supplierStatus;
    }

    public String getFromHost() {
        return fromHost;
    }

    public void setFromHost(String fromHost) {
        this.fromHost = fromHost;
    }

    public boolean isManageSupplierBySiteCode() {
        return manageSupplierBySiteCode;
    }

    public void setManageSupplierBySiteCode(boolean manageSupplierBySiteCode) {
        this.manageSupplierBySiteCode = manageSupplierBySiteCode;
    }

    public String getDefaultSiteCode() {
        return defaultSiteCode;
    }

    public void setDefaultSiteCode(String defaultSiteCode) {
        this.defaultSiteCode = defaultSiteCode;
    }

    public boolean isAcceptWarning() {
        return acceptWarning;
    }

    public void setAcceptWarning(boolean acceptWarning) {
        this.acceptWarning = acceptWarning;
    }

    public String getCalibrationSupplier() {
        return calibrationSupplier;
    }

    public void setCalibrationSupplier(String calibrationSupplier) {
        this.calibrationSupplier = calibrationSupplier;
    }

    public String getSuppressEscalationEmail() {
        return suppressEscalationEmail;
    }

    public void setSuppressEscalationEmail(String suppressEscalationEmail) {
        this.suppressEscalationEmail = suppressEscalationEmail;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getIsSmCreating()== null || this.getIsSmUpdating() == null) {
            String message = "Supplier Master Create or Update request expects a value for the following : \nReceived the values :\nIs SM Creating : " + getIsSmCreating()
                    + ":\nIs SM Updating : " + getIsSmUpdating();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "SmCreateOrUpdateRequestDTO{" + "loginId=" + loginId + ", isSmCreating=" + isSmCreating + ", isSmUpdating=" + isSmUpdating + ", isCommentsRevised=" + isCommentsRevised + ", VNumber=" + VNumber + ", VName=" + VName + ", VStatus=" + VStatus + ", MRP_Status=" + MRP_Status + ", parentVNumber=" + parentVNumber + ", VLastRec=" + VLastRec + ", poYrToDateAmt=" + poYrToDateAmt + ", prevsYrPoTotalAmt=" + prevsYrPoTotalAmt + ", SrCategory=" + SrCategory + ", subtierType=" + subtierType + ", appliesToFracas=" + appliesToFracas + ", toolMfgOnly=" + toolMfgOnly + ", VType=" + VType + ", businessUnit=" + businessUnit + ", dateLastLogin=" + dateLastLogin + ", pymntYrToDateAmt=" + pymntYrToDateAmt + ", supplierMtsn=" + supplierMtsn + ", isSupplierViewOnly=" + isSupplierViewOnly + ", comments=" + comments + ", attachmentGrp=" + attachmentGrp + ", RStatus=" + RStatus + ", supplierStatus=" + supplierStatus + ", fromHost=" + fromHost + ", manageSupplierBySiteCode=" + manageSupplierBySiteCode + ", defaultSiteCode=" + defaultSiteCode + '}';
    }

    
}
