// LINT_TAG 3C86B1B5FD39671ADD9E528D69C35F0C2D4C3833EE551EF275B7F94206A72C70

package com.tiptech.tipqadatamodel.domain;

public class StgAltItem extends StgMasterBase {
    private long stgAltItemId;
    private String partNumber;
    private Long altPartSeqNo;
    private String preferredPart;
    private String supplier;
    private String supplierPartNumber;
    private String supplierPartRev;
    private String manufacturer;
    private String mfgPartNumber;
    private String mfgPartRev;

    public StgAltItem() {
        super();
    }

    public long getStgAltItemId() {
        return stgAltItemId;
    }

    public void setStgAltItemId(long stgAltItemId) {
        this.stgAltItemId = stgAltItemId;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public Long getAltPartSeqNo() {
        return altPartSeqNo;
    }

    public void setAltPartSeqNo(Long altPartSeqNo) {
        this.altPartSeqNo = altPartSeqNo;
    }

    public String getPreferredPart() {
        return preferredPart;
    }

    public void setPreferredPart(String preferredPart) {
        this.preferredPart = preferredPart;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSupplierPartNumber() {
        return supplierPartNumber;
    }

    public void setSupplierPartNumber(String supplierPartNumber) {
        this.supplierPartNumber = supplierPartNumber;
    }

    public String getSupplierPartRev() {
        return supplierPartRev;
    }

    public void setSupplierPartRev(String supplierPartRev) {
        this.supplierPartRev = supplierPartRev;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getMfgPartNumber() {
        return mfgPartNumber;
    }

    public void setMfgPartNumber(String mfgPartNumber) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public String getMfgPartRev() {
        return mfgPartRev;
    }

    public void setMfgPartRev(String mfgPartRev) {
        this.mfgPartRev = mfgPartRev;
    }
}
