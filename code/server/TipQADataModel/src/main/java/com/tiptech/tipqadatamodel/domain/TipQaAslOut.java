// LINT_TAG DABAC162A19AAAD7234ADFF6CC03342636C94BC31DCABE5A43A7CDE257BC1272
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import java.util.Date;

public class TipQaAslOut extends DomainBase {
    private long GHostVendorPartStatusPk;
    private long transId;
    private String supplierNumber;
    private String siteCode;
    private String partNumber;
    private String supplierStatus;
    private String businessUnit;
    private String hostMrpType;
    private String hostOrganizationAsl;
    private Date hostTransDate;
    private String transtat;
    private String transType;
    private String hostOrganizationPart;
    private String hostOrganizationVendor;
    private String errorMsg;
    private Date effectiveFrom;
    private Date effectiveTo;
    private Integer errorCode;
    private String partRevision;
    private String pnAslStatus;

    public TipQaAslOut(Object[] item) {
        int i = 0;

        this.GHostVendorPartStatusPk = ((BigDecimal) item[i++]).longValue();
        this.transId = ((BigDecimal) item[i++]).longValue();
        this.supplierNumber = (String) item[i++];
        this.siteCode = (String) item[i++];
        this.partNumber = (String) item[i++];
        this.supplierStatus = (String) item[i++];
        this.businessUnit = (String) item[i++];
        this.hostMrpType = (String) item[i++];
        this.hostOrganizationAsl = (String) item[i++];
        this.hostTransDate = item[i] == null ? null : (Date) item[i];
        ++i;
        this.transtat = (String) item[i++];
        this.transType = (String) item[i++];
        this.hostOrganizationPart = (String) item[i++];
        this.hostOrganizationVendor = (String) item[i++];
        this.errorMsg = (String) item[i++];
        this.effectiveFrom = item[i] == null ? null : (Date) item[i];
        ++i;
        this.effectiveTo = item[i] == null ? null : (Date) item[i];
        ++i;
        this.errorCode = (Integer) item[i++];
        this.partRevision = (String) item[i++];
        this.pnAslStatus = (String) item[i++];
    }

    public TipQaAslOut(long transId, String supplierNumber, String partNumber, String transType,
                       String hostOrganizationAsl, String partRevision, String pnAslStatus) {
        this.transId = transId;
        this.supplierNumber = supplierNumber;
        this.partNumber = partNumber;
        this.transType = transType;
        this.hostOrganizationAsl = hostOrganizationAsl;
        this.partRevision = partRevision;
        this.pnAslStatus = pnAslStatus;
    }

    public long getGHostVendorPartStatusPk() {
        return this.GHostVendorPartStatusPk;
    }

    public void setGHostVendorPartStatusPk(long GHostVendorPartStatusPk) {
        this.GHostVendorPartStatusPk = GHostVendorPartStatusPk;
    }

    public long getTransId() {
        return this.transId;
    }

    public void setTransId(long transId) {
        this.transId = transId;
    }

    public String getSupplierNumber() {
        return this.supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getSiteCode() {
        return this.siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getPartNumber() {
        return this.partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getSupplierStatus() {
        return this.supplierStatus;
    }

    public void setSupplierStatus(String supplierStatus) {
        this.supplierStatus = supplierStatus;
    }

    public String getBusinessUnit() {
        return this.businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getHostMrpType() {
        return this.hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public String getHostOrganizationAsl() {
        return this.hostOrganizationAsl;
    }

    public void setHostOrganizationAsl(String hostOrganizationAsl) {
        this.hostOrganizationAsl = hostOrganizationAsl;
    }

    public Date getHostTransDate() {
        return this.hostTransDate;
    }

    public void setHostTransDate(Date hostTransDate) {
        this.hostTransDate = hostTransDate;
    }

    public String getTranstat() {
        return this.transtat;
    }

    public void setTranstat(String transtat) {
        this.transtat = transtat;
    }

    public String getTransType() {
        return this.transType;
    }

    public void setTransType(String transType) {
        this.transType = transType;
    }

    public String getHostOrganizationPart() {
        return this.hostOrganizationPart;
    }

    public void setHostOrganizationPart(String hostOrganizationPart) {
        this.hostOrganizationPart = hostOrganizationPart;
    }

    public String getHostOrganizationVendor() {
        return this.hostOrganizationVendor;
    }

    public void setHostOrganizationVendor(String hostOrganizationVendor) {
        this.hostOrganizationVendor = hostOrganizationVendor;
    }

    public String getErrorMsg() {
        return this.errorMsg;
    }

    public void setErrorMsg(String errorMsg) {
        if(errorMsg != null && errorMsg.length()>100) {
            errorMsg = errorMsg.substring(0,100);
        }
        this.errorMsg = errorMsg;
    }

    public Date getEffectiveFrom() {
        return this.effectiveFrom;
    }

    public void setEffectiveFrom(Date effectiveFrom) {
        this.effectiveFrom = effectiveFrom;
    }

    public Date getEffectiveTo() {
        return this.effectiveTo;
    }

    public void setEffectiveTo(Date effectiveTo) {
        this.effectiveTo = effectiveTo;
    }

    public Integer getErrorCode() {
        return errorCode;
    }

    public void setErrorCode(Integer errorCode) {
        this.errorCode = errorCode;
    }

    public String getPartRevision() {
        return this.partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getPnAslStatus() {
        return this.pnAslStatus;
    }

    public void setPnAslStatus(String pnAslStatus) {
        this.pnAslStatus = pnAslStatus;
    }
}


