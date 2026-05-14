// LINT_TAG C3BF8501D438C2916B67D49BF00EE4652E08F4039DE0D749AEFE90420F95B496
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_VENDOR_REPORT_SETUP_HIST")
public class GVendorReportSetupHist extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_VENDOR_REPORT_SETUP_HIST_PK")
    private long GVendorReportSetupHistPk;
    @Column(name = "SUPPLIER_REVISION", nullable = false)
    private long supplierRevision;
    @Column(name = "G_VENDOR_REPORT_SETUP_PK", nullable = false)
    private long GVendorReportSetupPk;
    @Column(name = "SUPPLIER", nullable = false, length = 30)
    private String supplier;
    @Column(name = "SITE_CODE", nullable = false, length = 15)
    private String siteCode;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "V_QUAL_LAST", length = 30)
    private String VQualLast;
    @Column(name = "V_QUAL_EMAIL", length = 100)
    private String VQualEmail;
    @Column(name = "DLVR_PRFM_TRGT")
    private BigDecimal dlvrPrfmTrgt;
    @Column(name = "QLTY_PRFM_TRGT")
    private BigDecimal qltyPrfmTrgt;
    @Column(name = "LETTER_GROUP", length = 3)
    private String letterGroup;
    @Column(name = "DEST_BY_PRINTER", nullable = false, length = 1)
    private String destByPrinter;
    @Column(name = "DEST_BY_EMAIL", nullable = false, length = 1)
    private String destByEmail;
    @Column(name = "DEST_BY_FAX", nullable = false, length = 1)
    private String destByFax;
    @Column(name = "USE_ALERT_RATING", nullable = false, length = 1)
    private String useAlertRating;
    @Column(name = "RATING_ALERT_USER", length = 8)
    private String ratingAlertUser;
    @Column(name = "ALERT_RATING_PERCNT")
    private BigDecimal alertRatingPercnt;
    @Column(name = "ALERT_USE_RATE", nullable = false, length = 3)
    private String alertUseRate;
    @Column(name = "V_QUAL_FIRST", length = 20)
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