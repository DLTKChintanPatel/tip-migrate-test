// LINT_TAG 8B977E568E08443090A45D4F1F6CB0DCE1066A4AD6BA84D1080CD11243AAFFD7
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class SupplierHistory implements SupplierHistoryResponseInt {
    private long GVendorHistPk;
    private long supplierRevision;
    private String whoModified;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateModified;
    private long GVendorPk;
    private String VNumber;
    private String VName;
    private String supplierStatus;
    private String parentVNumber;
    private String VType;
    private String srCategory;
    private String subtierType;
    private String appliesToFracas;
    private String toolMfgOnly;
    private BigDecimal poYrToDateAmt;
    private BigDecimal pymntYrToDateAmt;
    private BigDecimal prevsYrPoTotalAmt;
    private String VStatus;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date VLastRec;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dateLastLogin;
    private String businessUnit;
    private Long supplierMtsn;
    private long attachmentGrp;
    private String RStatus;

    public long getGVendorHistPk() {
        return GVendorHistPk;
    }

    public void setGVendorHistPk(long GVendorHistPk) {
        this.GVendorHistPk = GVendorHistPk;
    }

    public void setSupplierRevision(long supplierRevision) {
        this.supplierRevision = supplierRevision;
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

    public String getSupplierStatus() {
        return supplierStatus;
    }

    public void setSupplierStatus(String supplierStatus) {
        this.supplierStatus = supplierStatus;
    }

    public String getParentVNumber() {
        return parentVNumber;
    }

    public void setParentVNumber(String parentVNumber) {
        this.parentVNumber = parentVNumber;
    }

    public String getVType() {
        return VType;
    }

    public void setVType(String VType) {
        this.VType = VType;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }

    public String getSubtierType() {
        return subtierType;
    }

    public void setSubtierType(String subtierType) {
        this.subtierType = subtierType;
    }

    public String getAppliesToFracas() {
        return appliesToFracas;
    }

    public void setAppliesToFracas(String appliesToFracas) {
        this.appliesToFracas = appliesToFracas;
    }

    public String getToolMfgOnly() {
        return toolMfgOnly;
    }

    public void setToolMfgOnly(String toolMfgOnly) {
        this.toolMfgOnly = toolMfgOnly;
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

    public Date getDateLastLogin() {
        return dateLastLogin;
    }

    public void setDateLastLogin(Date dateLastLogin) {
        this.dateLastLogin = dateLastLogin;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getSupplierMtsn() {
        return supplierMtsn;
    }

    public void setSupplierMtsn(Long supplierMtsn) {
        this.supplierMtsn = supplierMtsn;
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

    @Override
    public long getSupplierRevision() {
        return supplierRevision;
    }

    @Override
    public String getMainRecordIdentity() {
        return String.valueOf(GVendorPk);
    }

    @Override
    public long getMtsnForHistory() {
        return supplierMtsn == null ? 0L: supplierMtsn;
    }

    @Override
    public long getAttachmentGrpForHistory() {
        return attachmentGrp;
    }
}
