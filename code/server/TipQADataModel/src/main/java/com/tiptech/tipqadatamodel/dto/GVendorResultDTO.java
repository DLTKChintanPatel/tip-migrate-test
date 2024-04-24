// LINT_TAG 96931C9B1DC4E6D1977D36EC3259EBBFCD57E1C21D272A04F908D29EB62B51AC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author jmc
 */
public class GVendorResultDTO extends BaseDTO{
    private long GVendorPk;
     private String VNumber;
     private String VName;
     private String VStatus;
     @JsonSerialize(using=JsonDateSerializer.class)
     @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date VLastRec;
     private String VBussCode;
     private String VLaborType;
     private String VQualityRate;
     private String VDeliverRate;
     private String VPriceRate;
     private String VOtherRate;
     private BigDecimal VOverall;
     private BigDecimal VOverall3;
     private BigDecimal VOverall12;
     private BigDecimal VQuality;
     private BigDecimal VQuality3;
     private BigDecimal VQuality12;
     private BigDecimal VPercentGoal;
     private BigDecimal VNumberGoal;
     private String VType;
     private Long supplierMtsn;
     @JsonSerialize(using=JsonDateSerializer.class)
     @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date dockDate;
     private String RStatus;
     private Long ratemonth;
     private Long rateyear;
     private String VBussType;
     private String activity;
     private BigDecimal VOverall6;
     private BigDecimal VQuality6;
     private String businessUnit;
     private long attachmentGrp;
     private String srCategory;
     private BigDecimal poYrToDateAmt;
     private BigDecimal pymntYrToDateAmt;
     private BigDecimal prevsYrPoTotalAmt;
     private String supplierStatus;
     private String appliesToFracas;
     private String parentVNumber;
     private String issuingAgencyCode;
     private String enterpriseIdentifier;
     private String fromHost;
     private String hostMrpType;
     private String hostOrganization;
     @JsonSerialize(using=JsonDateSerializer.class)
     @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date hostLastImportDate;
     @JsonSerialize(using=JsonDateSerializer.class)
     @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date dateLastLogin;
     private String toolMfgOnly;
     private String subtierType;
     
     //Non DB field
     private boolean isVendorSubtier;
     private SrSetup srSetup;
     private String calibrationSupplier;
     private String suppressEscalationEmail;
     

    public GVendorResultDTO() {
    }

    public long getGVendorPk() {
        return GVendorPk;
    }

    public void setGVendorPk(long GVendorPk) {
        this.GVendorPk = GVendorPk;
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

    public Date getVLastRec() {
        return VLastRec;
    }

    public void setVLastRec(Date VLastRec) {
        this.VLastRec = VLastRec;
    }

    public String getVBussCode() {
        return VBussCode;
    }

    public void setVBussCode(String VBussCode) {
        this.VBussCode = VBussCode;
    }

    public String getVLaborType() {
        return VLaborType;
    }

    public void setVLaborType(String VLaborType) {
        this.VLaborType = VLaborType;
    }

    public String getVQualityRate() {
        return VQualityRate;
    }

    public void setVQualityRate(String VQualityRate) {
        this.VQualityRate = VQualityRate;
    }

    public String getVDeliverRate() {
        return VDeliverRate;
    }

    public void setVDeliverRate(String VDeliverRate) {
        this.VDeliverRate = VDeliverRate;
    }

    public String getVPriceRate() {
        return VPriceRate;
    }

    public void setVPriceRate(String VPriceRate) {
        this.VPriceRate = VPriceRate;
    }

    public String getVOtherRate() {
        return VOtherRate;
    }

    public void setVOtherRate(String VOtherRate) {
        this.VOtherRate = VOtherRate;
    }

    public BigDecimal getVOverall() {
        return VOverall;
    }

    public void setVOverall(BigDecimal VOverall) {
        this.VOverall = VOverall;
    }

    public BigDecimal getVOverall3() {
        return VOverall3;
    }

    public void setVOverall3(BigDecimal VOverall3) {
        this.VOverall3 = VOverall3;
    }

    public BigDecimal getVOverall12() {
        return VOverall12;
    }

    public void setVOverall12(BigDecimal VOverall12) {
        this.VOverall12 = VOverall12;
    }

    public BigDecimal getVQuality() {
        return VQuality;
    }

    public void setVQuality(BigDecimal VQuality) {
        this.VQuality = VQuality;
    }

    public BigDecimal getVQuality3() {
        return VQuality3;
    }

    public void setVQuality3(BigDecimal VQuality3) {
        this.VQuality3 = VQuality3;
    }

    public BigDecimal getVQuality12() {
        return VQuality12;
    }

    public void setVQuality12(BigDecimal VQuality12) {
        this.VQuality12 = VQuality12;
    }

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

    public String getVType() {
        return VType;
    }

    public void setVType(String VType) {
        this.VType = VType;
    }

    public Long getSupplierMtsn() {
        return supplierMtsn;
    }

    public void setSupplierMtsn(Long supplierMtsn) {
        this.supplierMtsn = supplierMtsn;
    }

    public Date getDockDate() {
        return dockDate;
    }

    public void setDockDate(Date dockDate) {
        this.dockDate = dockDate;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public Long getRatemonth() {
        return ratemonth;
    }

    public void setRatemonth(Long ratemonth) {
        this.ratemonth = ratemonth;
    }

    public Long getRateyear() {
        return rateyear;
    }

    public void setRateyear(Long rateyear) {
        this.rateyear = rateyear;
    }

    public String getVBussType() {
        return VBussType;
    }

    public void setVBussType(String VBussType) {
        this.VBussType = VBussType;
    }

    public String getActivity() {
        return activity;
    }

    public void setActivity(String activity) {
        this.activity = activity;
    }

    public BigDecimal getVOverall6() {
        return VOverall6;
    }

    public void setVOverall6(BigDecimal VOverall6) {
        this.VOverall6 = VOverall6;
    }

    public BigDecimal getVQuality6() {
        return VQuality6;
    }

    public void setVQuality6(BigDecimal VQuality6) {
        this.VQuality6 = VQuality6;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }

    public BigDecimal getPoYrToDateAmt() {
        return poYrToDateAmt;
    }

    public void setPoYrToDateAmt(BigDecimal poYrToDateAmt) {
        this.poYrToDateAmt = poYrToDateAmt;
    }

    public BigDecimal getPymntYrToDateAmt() {
        return pymntYrToDateAmt;
    }

    public void setPymntYrToDateAmt(BigDecimal pymntYrToDateAmt) {
        this.pymntYrToDateAmt = pymntYrToDateAmt;
    }

    public BigDecimal getPrevsYrPoTotalAmt() {
        return prevsYrPoTotalAmt;
    }

    public void setPrevsYrPoTotalAmt(BigDecimal prevsYrPoTotalAmt) {
        this.prevsYrPoTotalAmt = prevsYrPoTotalAmt;
    }

    public String getSupplierStatus() {
        return supplierStatus;
    }

    public void setSupplierStatus(String supplierStatus) {
        this.supplierStatus = supplierStatus;
    }

    public String getAppliesToFracas() {
        return appliesToFracas;
    }

    public void setAppliesToFracas(String appliesToFracas) {
        this.appliesToFracas = appliesToFracas;
    }

    public String getParentVNumber() {
        return parentVNumber;
    }

    public void setParentVNumber(String parentVNumber) {
        this.parentVNumber = parentVNumber;
    }

    public String getIssuingAgencyCode() {
        return issuingAgencyCode;
    }

    public void setIssuingAgencyCode(String issuingAgencyCode) {
        this.issuingAgencyCode = issuingAgencyCode;
    }

    public String getEnterpriseIdentifier() {
        return enterpriseIdentifier;
    }

    public void setEnterpriseIdentifier(String enterpriseIdentifier) {
        this.enterpriseIdentifier = enterpriseIdentifier;
    }

    public String getFromHost() {
        return fromHost;
    }

    public void setFromHost(String fromHost) {
        this.fromHost = fromHost;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public Date getDateLastLogin() {
        return dateLastLogin;
    }

    public void setDateLastLogin(Date dateLastLogin) {
        this.dateLastLogin = dateLastLogin;
    }

    public String getToolMfgOnly() {
        return toolMfgOnly;
    }

    public void setToolMfgOnly(String toolMfgOnly) {
        this.toolMfgOnly = toolMfgOnly;
    }

    public String getSubtierType() {
        return subtierType;
    }

    public void setSubtierType(String subtierType) {
        this.subtierType = subtierType;
    }   

    public boolean isIsVendorSubtier() {
        return isVendorSubtier;
    }

    public void setIsVendorSubtier(boolean isVendorSubtier) {
        this.isVendorSubtier = isVendorSubtier;
    }

    public SrSetup getSrSetup() {
        return srSetup;
    }

    public void setSrSetup(SrSetup srSetup) {
        this.srSetup = srSetup;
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
}
