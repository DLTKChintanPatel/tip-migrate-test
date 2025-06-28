// LINT_TAG C3BF8501D438C2916B67D49BF00EE4652E08F4039DE0D749AEFE90420F95B496
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;

public class GVendorReportSetupHist extends DomainBase {
    private long GVendorReportSetupHistPk;
    private long supplierRevision;
    private long GVendorReportSetupPk;
    private String supplier;
    private String siteCode;
    private String businessUnit;
    private String RStatus;
    private String VQualLast;
    private String VQualEmail;
    private BigDecimal dlvrPrfmTrgt;
    private BigDecimal qltyPrfmTrgt;
    private String letterGroup;
    private String destByPrinter;
    private String destByEmail;
    private String destByFax;
    private String useAlertRating;
    private String ratingAlertUser;
    private BigDecimal alertRatingPercnt;
    private String alertUseRate;
    private String VQualFirst;

    public long getGVendorReportSetupHistPk() {
        return GVendorReportSetupHistPk;
    }

    public void setGVendorReportSetupHistPk(long GVendorReportSetupHistPk) {
        this.GVendorReportSetupHistPk = GVendorReportSetupHistPk;
    }

    public long getSupplierRevision() {
        return supplierRevision;
    }

    public void setSupplierRevision(long supplierRevision) {
        this.supplierRevision = supplierRevision;
    }

    public long getGVendorReportSetupPk() {
        return GVendorReportSetupPk;
    }

    public void setGVendorReportSetupPk(long GVendorReportSetupPk) {
        this.GVendorReportSetupPk = GVendorReportSetupPk;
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

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getVQualLast() {
        return VQualLast;
    }

    public void setVQualLast(String VQualLast) {
        this.VQualLast = VQualLast;
    }

    public String getVQualEmail() {
        return VQualEmail;
    }

    public void setVQualEmail(String VQualEmail) {
        this.VQualEmail = VQualEmail;
    }

    public BigDecimal getDlvrPrfmTrgt() {
        return dlvrPrfmTrgt;
    }

    public void setDlvrPrfmTrgt(BigDecimal dlvrPrfmTrgt) {
        this.dlvrPrfmTrgt = dlvrPrfmTrgt;
    }

    public BigDecimal getQltyPrfmTrgt() {
        return qltyPrfmTrgt;
    }

    public void setQltyPrfmTrgt(BigDecimal qltyPrfmTrgt) {
        this.qltyPrfmTrgt = qltyPrfmTrgt;
    }

    public String getLetterGroup() {
        return letterGroup;
    }

    public void setLetterGroup(String letterGroup) {
        this.letterGroup = letterGroup;
    }

    public String getDestByPrinter() {
        return destByPrinter;
    }

    public void setDestByPrinter(String destByPrinter) {
        this.destByPrinter = destByPrinter;
    }

    public String getDestByEmail() {
        return destByEmail;
    }

    public void setDestByEmail(String destByEmail) {
        this.destByEmail = destByEmail;
    }

    public String getDestByFax() {
        return destByFax;
    }

    public void setDestByFax(String destByFax) {
        this.destByFax = destByFax;
    }

    public String getUseAlertRating() {
        return useAlertRating;
    }

    public void setUseAlertRating(String useAlertRating) {
        this.useAlertRating = useAlertRating;
    }

    public String getRatingAlertUser() {
        return ratingAlertUser;
    }

    public void setRatingAlertUser(String ratingAlertUser) {
        this.ratingAlertUser = ratingAlertUser;
    }

    public BigDecimal getAlertRatingPercnt() {
        return alertRatingPercnt;
    }

    public void setAlertRatingPercnt(BigDecimal alertRatingPercnt) {
        this.alertRatingPercnt = alertRatingPercnt;
    }

    public String getAlertUseRate() {
        return alertUseRate;
    }

    public void setAlertUseRate(String alertUseRate) {
        this.alertUseRate = alertUseRate;
    }

    public String getVQualFirst() {
        return VQualFirst;
    }

    public void setVQualFirst(String VQualFirst) {
        this.VQualFirst = VQualFirst;
    }
}
