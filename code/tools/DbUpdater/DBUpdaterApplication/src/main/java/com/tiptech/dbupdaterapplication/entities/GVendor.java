package com.tiptech.dbupdaterapplication.entities;

import com.tiptech.tipqadatamodel.domain.DomainBase;

import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;

public class GVendor  implements Serializable {

    private long GVendorPk;
    private String VNumber;
    private String VName;
    private String VStatus;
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
    private Date hostLastImportDate;
    private Date dateLastLogin;
    private String toolMfgOnly;
    private String subtierType;
    private String riActivity;
    private String riQualityActivity;
    private String poActivity;
    private String ncActivity;
    private String calibrationSupplier;
    private String suppressEscalationEmail;

    public GVendor() {
    }


    public GVendor(long GVendorPk, String VNumber, String VStatus, String RStatus, String businessUnit, long attachmentGrp, String srCategory, String supplierStatus, String appliesToFracas, String fromHost, String toolMfgOnly) {
        this.GVendorPk = GVendorPk;
        this.VNumber = VNumber;
        this.VStatus = VStatus;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
        this.attachmentGrp = attachmentGrp;
        this.srCategory = srCategory;
        this.supplierStatus = supplierStatus;
        this.appliesToFracas = appliesToFracas;
        this.fromHost = fromHost;
        this.toolMfgOnly = toolMfgOnly;
    }
    public GVendor(long GVendorPk, String VNumber, String VName, String VStatus, Date VLastRec, String VBussCode, String VLaborType, String VQualityRate,
                   String VDeliverRate, String VPriceRate, String VOtherRate, BigDecimal VOverall, BigDecimal VOverall3, BigDecimal VOverall12, BigDecimal VQuality,
                   BigDecimal VQuality3, BigDecimal VQuality12, BigDecimal VPercentGoal, BigDecimal VNumberGoal, String VType, Long supplierMtsn, Date dockDate, String RStatus,
                   Long ratemonth, Long rateyear, String VBussType, String activity, BigDecimal VOverall6, BigDecimal VQuality6, String businessUnit, long attachmentGrp,
                   String srCategory, BigDecimal poYrToDateAmt, BigDecimal pymntYrToDateAmt, BigDecimal prevsYrPoTotalAmt, String supplierStatus, String appliesToFracas,
                   String parentVNumber, String issuingAgencyCode, String enterpriseIdentifier, String fromHost, String hostMrpType, String hostOrganization,
                   Date hostLastImportDate, Date dateLastLogin, String toolMfgOnly, String subtierType, String riActivity, String poActivity, String ncActivity,
                   String riQualityActivity) {
        this.GVendorPk = GVendorPk;
        this.VNumber = VNumber;
        this.VName = VName;
        this.VStatus = VStatus;
        this.VLastRec = VLastRec;
        this.VBussCode = VBussCode;
        this.VLaborType = VLaborType;
        this.VQualityRate = VQualityRate;
        this.VDeliverRate = VDeliverRate;
        this.VPriceRate = VPriceRate;
        this.VOtherRate = VOtherRate;
        this.VOverall = VOverall;
        this.VOverall3 = VOverall3;
        this.VOverall12 = VOverall12;
        this.VQuality = VQuality;
        this.VQuality3 = VQuality3;
        this.VQuality12 = VQuality12;
        this.VPercentGoal = VPercentGoal;
        this.VNumberGoal = VNumberGoal;
        this.VType = VType;
        this.supplierMtsn = supplierMtsn;
        this.dockDate = dockDate;
        this.RStatus = RStatus;
        this.ratemonth = ratemonth;
        this.rateyear = rateyear;
        this.VBussType = VBussType;
        this.activity = activity;
        this.VOverall6 = VOverall6;
        this.VQuality6 = VQuality6;
        this.businessUnit = businessUnit;
        this.attachmentGrp = attachmentGrp;
        this.srCategory = srCategory;
        this.poYrToDateAmt = poYrToDateAmt;
        this.pymntYrToDateAmt = pymntYrToDateAmt;
        this.prevsYrPoTotalAmt = prevsYrPoTotalAmt;
        this.supplierStatus = supplierStatus;
        this.appliesToFracas = appliesToFracas;
        this.parentVNumber = parentVNumber;
        this.issuingAgencyCode = issuingAgencyCode;
        this.enterpriseIdentifier = enterpriseIdentifier;
        this.fromHost = fromHost;
        this.hostMrpType = hostMrpType;
        this.hostOrganization = hostOrganization;
        this.hostLastImportDate = hostLastImportDate;
        this.dateLastLogin = dateLastLogin;
        this.toolMfgOnly = toolMfgOnly;
        this.subtierType = subtierType;
        this.riActivity = riActivity;
        this.riQualityActivity = riQualityActivity;
        this.poActivity = poActivity;
        this.ncActivity = ncActivity;
    }

    public GVendor(Object [] item) {
        int index = 0;

        this.setGVendorPk(item[index] != null? ((BigDecimal)item[index]).longValue() : 0);
        index++;
        this.setVNumber((String) item[index++]);
        this.setVName((String) item[index++]);
        this.setVStatus((String) item[index++]);
        this.setVLastRec((Date) item[index++]);
        this.setVBussCode((String) item[index++]);
        this.setVLaborType((String) item[index++]);
        this.setVQualityRate((String) item[index++]);
        this.setVDeliverRate((String) item[index++]);
        this.setVPriceRate((String) item[index++]);
        this.setVOtherRate((String) item[index++]);
        this.setVOverall((item[index] != null) ? ((BigDecimal) item[index]) : null);
        index++;
        this.setVOverall3((item[index] != null) ? ((BigDecimal) item[index]) : null);
        index++;
        this.setVOverall12((item[index] != null) ? ((BigDecimal) item[index]) : null);
        index++;
        this.setVQuality((item[index] != null) ? ((BigDecimal) item[index]) : null);
        index++;
        this.setVQuality3((item[index] != null) ? ((BigDecimal) item[index]) : null);
        index++;
        this.setVQuality12((item[index] != null) ? ((BigDecimal) item[index]) : null);
        index++;
        this.setVPercentGoal((item[index] != null) ? ((BigDecimal) item[index]) : null);
        index++;
        this.setVNumberGoal((item[index] != null) ? ((BigDecimal) item[index]) : null);
        index++;
        this.setVType((String) item[index++]);
        this.setSupplierMtsn(item[index] != null? ((Number)item[index]).longValue() : null);
        index++;
        this.setDockDate((Date) item[index++]);
        this.setRStatus((String) item[index++]);
        this.setRatemonth((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setRateyear((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setVBussType((String) item[index++]);
        this.setActivity((String) item[index++]);
        this.setVOverall6((item[index] != null) ? ((BigDecimal) item[index]) : null);
        index++;
        this.setVQuality6((item[index] != null) ? ((BigDecimal) item[index]) : null);
        index++;
        this.setBusinessUnit((String) item[index++]);
        this.setAttachmentGrp((item[index] != null) ? ((BigDecimal) item[index]).longValue() : 0);
        index++;
        this.setSrCategory((String) item[index++]);
        this.setPoYrToDateAmt((item[index] != null) ? ((BigDecimal) item[index]) : null);
        index++;
        this.setPymntYrToDateAmt((item[index] != null) ? ((BigDecimal) item[index]) : null);
        index++;
        this.setPrevsYrPoTotalAmt((item[index] != null) ? ((BigDecimal) item[index]) : null);
        index++;
        this.setSupplierStatus((String) item[index++]);
        this.setAppliesToFracas((String) item[index++]);
        this.setParentVNumber((String) item[index++]);
        this.setIssuingAgencyCode((String) item[index++]);
        this.setEnterpriseIdentifier((String) item[index++]);
        this.setFromHost((String) item[index++]);
        this.setHostMrpType((String) item[index++]);
        this.setHostOrganization((String) item[index++]);
        this.setHostLastImportDate((Date) item[index++]);
        this.setDateLastLogin((Date) item[index++]);
        this.setToolMfgOnly((String) item[index++]);
        this.setSubtierType((String) item[index++]);
        this.setRiActivity((String) item[index++]);
        this.setPoActivity((String) item[index++]);
        this.setNcActivity((String) item[index++]);
    }

    public long getGVendorPk() {
        return this.GVendorPk;
    }

    public void setGVendorPk(long GVendorPk) {
        this.GVendorPk = GVendorPk;
    }
    public String getVNumber() {
        return this.VNumber;
    }

    public void setVNumber(String VNumber) {
        this.VNumber = VNumber;
    }
    public String getVName() {
        return this.VName;
    }

    public void setVName(String VName) {
        this.VName = VName;
    }
    public String getVStatus() {
        return this.VStatus;
    }

    public void setVStatus(String VStatus) {
        this.VStatus = VStatus;
    }
    public Date getVLastRec() {
        return this.VLastRec;
    }

    public void setVLastRec(Date VLastRec) {
        this.VLastRec = VLastRec;
    }
    public String getVBussCode() {
        return this.VBussCode;
    }

    public void setVBussCode(String VBussCode) {
        this.VBussCode = VBussCode;
    }
    public String getVLaborType() {
        return this.VLaborType;
    }

    public void setVLaborType(String VLaborType) {
        this.VLaborType = VLaborType;
    }
    public String getVQualityRate() {
        return this.VQualityRate;
    }

    public void setVQualityRate(String VQualityRate) {
        this.VQualityRate = VQualityRate;
    }
    public String getVDeliverRate() {
        return this.VDeliverRate;
    }

    public void setVDeliverRate(String VDeliverRate) {
        this.VDeliverRate = VDeliverRate;
    }
    public String getVPriceRate() {
        return this.VPriceRate;
    }

    public void setVPriceRate(String VPriceRate) {
        this.VPriceRate = VPriceRate;
    }
    public String getVOtherRate() {
        return this.VOtherRate;
    }

    public void setVOtherRate(String VOtherRate) {
        this.VOtherRate = VOtherRate;
    }
    public BigDecimal getVOverall() {
        return this.VOverall;
    }

    public void setVOverall(BigDecimal VOverall) {
        this.VOverall = VOverall;
    }
    public BigDecimal getVOverall3() {
        return this.VOverall3;
    }

    public void setVOverall3(BigDecimal VOverall3) {
        this.VOverall3 = VOverall3;
    }
    public BigDecimal getVOverall12() {
        return this.VOverall12;
    }

    public void setVOverall12(BigDecimal VOverall12) {
        this.VOverall12 = VOverall12;
    }
    public BigDecimal getVQuality() {
        return this.VQuality;
    }

    public void setVQuality(BigDecimal VQuality) {
        this.VQuality = VQuality;
    }
    public BigDecimal getVQuality3() {
        return this.VQuality3;
    }

    public void setVQuality3(BigDecimal VQuality3) {
        this.VQuality3 = VQuality3;
    }
    public BigDecimal getVQuality12() {
        return this.VQuality12;
    }

    public void setVQuality12(BigDecimal VQuality12) {
        this.VQuality12 = VQuality12;
    }
    public BigDecimal getVPercentGoal() {
        return this.VPercentGoal;
    }

    public void setVPercentGoal(BigDecimal VPercentGoal) {
        this.VPercentGoal = VPercentGoal;
    }
    public BigDecimal getVNumberGoal() {
        return this.VNumberGoal;
    }

    public void setVNumberGoal(BigDecimal VNumberGoal) {
        this.VNumberGoal = VNumberGoal;
    }
    public String getVType() {
        return this.VType;
    }

    public void setVType(String VType) {
        this.VType = VType;
    }
    public Long getSupplierMtsn() {
        return this.supplierMtsn;
    }

    public void setSupplierMtsn(Long supplierMtsn) {
        this.supplierMtsn = supplierMtsn;
    }
    public Date getDockDate() {
        return this.dockDate;
    }

    public void setDockDate(Date dockDate) {
        this.dockDate = dockDate;
    }
    public String getRStatus() {
        return this.RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
    public Long getRatemonth() {
        return this.ratemonth;
    }

    public void setRatemonth(Long ratemonth) {
        this.ratemonth = ratemonth;
    }
    public Long getRateyear() {
        return this.rateyear;
    }

    public void setRateyear(Long rateyear) {
        this.rateyear = rateyear;
    }
    public String getVBussType() {
        return this.VBussType;
    }

    public void setVBussType(String VBussType) {
        this.VBussType = VBussType;
    }
    public String getActivity() {
        return this.activity;
    }

    public void setActivity(String activity) {
        this.activity = activity;
    }
    public BigDecimal getVOverall6() {
        return this.VOverall6;
    }

    public void setVOverall6(BigDecimal VOverall6) {
        this.VOverall6 = VOverall6;
    }
    public BigDecimal getVQuality6() {
        return this.VQuality6;
    }

    public void setVQuality6(BigDecimal VQuality6) {
        this.VQuality6 = VQuality6;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public long getAttachmentGrp() {
        return this.attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }
    public String getSrCategory() {
        return this.srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }
    public BigDecimal getPoYrToDateAmt() {
        return this.poYrToDateAmt;
    }

    public void setPoYrToDateAmt(BigDecimal poYrToDateAmt) {
        this.poYrToDateAmt = poYrToDateAmt;
    }
    public BigDecimal getPymntYrToDateAmt() {
        return this.pymntYrToDateAmt;
    }

    public void setPymntYrToDateAmt(BigDecimal pymntYrToDateAmt) {
        this.pymntYrToDateAmt = pymntYrToDateAmt;
    }
    public BigDecimal getPrevsYrPoTotalAmt() {
        return this.prevsYrPoTotalAmt;
    }

    public void setPrevsYrPoTotalAmt(BigDecimal prevsYrPoTotalAmt) {
        this.prevsYrPoTotalAmt = prevsYrPoTotalAmt;
    }
    public String getSupplierStatus() {
        return this.supplierStatus;
    }

    public void setSupplierStatus(String supplierStatus) {
        this.supplierStatus = supplierStatus;
    }
    public String getAppliesToFracas() {
        return this.appliesToFracas;
    }

    public void setAppliesToFracas(String appliesToFracas) {
        this.appliesToFracas = appliesToFracas;
    }
    public String getParentVNumber() {
        return this.parentVNumber;
    }

    public void setParentVNumber(String parentVNumber) {
        this.parentVNumber = parentVNumber;
    }
    public String getIssuingAgencyCode() {
        return this.issuingAgencyCode;
    }

    public void setIssuingAgencyCode(String issuingAgencyCode) {
        this.issuingAgencyCode = issuingAgencyCode;
    }
    public String getEnterpriseIdentifier() {
        return this.enterpriseIdentifier;
    }

    public void setEnterpriseIdentifier(String enterpriseIdentifier) {
        this.enterpriseIdentifier = enterpriseIdentifier;
    }
    public String getFromHost() {
        return this.fromHost;
    }

    public void setFromHost(String fromHost) {
        this.fromHost = fromHost;
    }
    public String getHostMrpType() {
        return this.hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }
    public String getHostOrganization() {
        return this.hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }
    public Date getHostLastImportDate() {
        return this.hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }
    public Date getDateLastLogin() {
        return this.dateLastLogin;
    }

    public void setDateLastLogin(Date dateLastLogin) {
        this.dateLastLogin = dateLastLogin;
    }
    public String getToolMfgOnly() {
        return this.toolMfgOnly;
    }

    public void setToolMfgOnly(String toolMfgOnly) {
        this.toolMfgOnly = toolMfgOnly;
    }

    public String getSubtierType() {
        return this.subtierType;
    }
    public void setSubtierType(String subtierType) {
        this.subtierType = subtierType;
    }

    public String getRiActivity() {
        return riActivity;
    }

    public void setRiActivity(String riActivity) {
        this.riActivity = riActivity;
    }

    public String getRiQualityActivity() {
        return riQualityActivity;
    }

    public void setRiQualityActivity(String riQualityActivity) {
        this.riQualityActivity = riQualityActivity;
    }

    public String getPoActivity() {
        return poActivity;
    }

    public void setPoActivity(String poActivity) {
        this.poActivity = poActivity;
    }

    public String getNcActivity() {
        return ncActivity;
    }

    public void setNcActivity(String ncActivity) {
        this.ncActivity = ncActivity;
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
