// LINT_TAG 179074902CBD810B818C1FB037F87B026FBA0EAEB096E48952CA05ECF67A93A3

package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_ALT_ITEM")
public class StgAltItem extends StgMasterBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "STG_ALT_ITEM_ID")
    private long stgAltItemId;
    @Column(name = "PART_NUMBER", nullable = false, length = 50)
    private String partNumber;
    @Column(name = "ALT_PART_SEQ_NO", nullable = false)
    private Long altPartSeqNo;
    @Column(name = "PREFERRED_PART", nullable = false, length = 1)
    private String preferredPart;
    @Column(name = "SUPPLIER", length = 30)
    private String supplier;
    @Column(name = "SUPPLIER_PART_NUMBER", length = 50)
    private String supplierPartNumber;
    @Column(name = "SUPPLIER_PART_REV", length = 20)
    private String supplierPartRev;
    @Column(name = "MANUFACTURER", length = 25)
    private String manufacturer;
    @Column(name = "MFG_PART_NUMBER", length = 50)
    private String mfgPartNumber;
    @Column(name = "MFG_PART_REV", length = 20)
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

    @Override
    public String toString() {
        return "StgAltItem{" +
                "stgAltItemId=" + stgAltItemId +
                ", partNumber='" + partNumber + '\'' +
                ", altPartSeqNo=" + altPartSeqNo +
                ", preferredPart='" + preferredPart + '\'' +
                ", supplier='" + supplier + '\'' +
                ", supplierPartNumber='" + supplierPartNumber + '\'' +
                ", supplierPartRev='" + supplierPartRev + '\'' +
                ", manufacturer='" + manufacturer + '\'' +
                ", mfgPartNumber='" + mfgPartNumber + '\'' +
                ", mfgPartRev='" + mfgPartRev + '\'' +
                '}';
    }
}