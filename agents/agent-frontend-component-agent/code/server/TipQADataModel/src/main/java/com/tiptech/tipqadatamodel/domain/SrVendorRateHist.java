// LINT_TAG E283BE84CD148BEF2F745057E7CA224009384464E72F4635074A25DE416FD927
package com.tiptech.tipqadatamodel.domain;

public class SrVendorRateHist extends BaseVendorRate {
    private long srVendorRateHistPk;
    private long srVendorRatePk;
    private long supplierRevision;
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
