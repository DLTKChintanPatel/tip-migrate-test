// LINT_TAG E283BE84CD148BEF2F745057E7CA224009384464E72F4635074A25DE416FD927
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "SR_VENDOR_RATE_HIST")
public class SrVendorRateHist extends BaseVendorRate {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "SR_VENDOR_RATE_HIST_PK")
    private long srVendorRateHistPk;
    @Column(name = "SR_VENDOR_RATE_PK", nullable = false)
    private long srVendorRatePk;
    @Column(name = "SUPPLIER_REVISION", nullable = false)
    private long supplierRevision;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;

    public long getSrVendorRateHistPk() {
        return srVendorRateHistPk;
    }

    public void setSrVendorRateHistPk(long srVendorRateHistPk) {
        this.srVendorRateHistPk = srVendorRateHistPk;
    }

    public long getSrVendorRatePk() {
        return srVendorRatePk;
    }

    public void setSrVendorRatePk(long srVendorRatePk) {
        this.srVendorRatePk = srVendorRatePk;
    }

    public long getSupplierRevision() {
        return supplierRevision;
    }

    public void setSupplierRevision(long supplierRevision) {
        this.supplierRevision = supplierRevision;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
}