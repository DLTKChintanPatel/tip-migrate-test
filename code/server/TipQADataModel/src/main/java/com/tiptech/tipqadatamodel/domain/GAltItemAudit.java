package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_ALT_ITEM_AUDIT")
public class GAltItemAudit extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_ALT_ITEM_AUDIT_PK")
    private long GAltItemAuditPk;
    @Column(name = "G_ALT_ITEM_PK", nullable = false)
    private long GAltItemPk;
    @Column(name = "REVISION")
    private long revision;
    @Column(name = "PART_NUMBER", nullable = false, length = 50)
    private String partNumber;
    @Column(name = "ALT_PART_SEQ_NO", nullable = false)
    private long altPartSeqNo;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @JsonProperty("RStatus")
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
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
    @Column(name = "HOST_ORGANIZATION", length = 10)
    private String hostOrganization;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "HOST_LAST_IMPORT_DATE", length = 7)
    private Date hostLastImportDate;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "HOST_MRP_TYPE", length = 12)
    private String hostMrpType;

    public long getGAltItemAuditPk() {
        return GAltItemAuditPk;
    }

    public void setGAltItemAuditPk(long GAltItemAuditPk) {
        this.GAltItemAuditPk = GAltItemAuditPk;
    }

    public long getGAltItemPk() {
        return GAltItemPk;
    }

    public void setGAltItemPk(long GAltItemPk) {
        this.GAltItemPk = GAltItemPk;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public long getAltPartSeqNo() {
        return altPartSeqNo;
    }

    public void setAltPartSeqNo(long altPartSeqNo) {
        this.altPartSeqNo = altPartSeqNo;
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

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }
}