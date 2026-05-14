// LINT_TAG 8527794155C3923BB35CC03ABDF03B8886FED293FC6EA4276C94ECE70AB5AFFE
package com.tiptech.tipqadatamodel.domain;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.Date;
import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_PO_LINE_ITEM")
public class StgPoLineItem extends StgMasterBase{
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "PO_LINE_ITEM_ID")
    private long poLineItemId;
    @Column(name = "PO_NUMBER", nullable = false, length = 20)
    private String poNumber;
    @Column(name = "RELEASE_NUM", nullable = false)
    private long releaseNum;
    @Column(name = "PO_LINE", nullable = false)
    private long poLine;
    @Column(name = "SHIPMENT_NUM", nullable = false)
    private long shipmentNum;
    @Column(name = "SHIPMENT_QTY")
    private BigDecimal shipmentQty;
    @JsonSerialize(using = UTCDateSerializer.class)
    @Column(name = "SCHEDULE_DATE", length = 8)
    private Date scheduleDate;
    @JsonSerialize(using = UTCDateSerializer.class)
    @Column(name = "DATE_MRP_NEEDED", length = 8)
    private Date dateMrpNeeded;
    @JsonSerialize(using = UTCDateSerializer.class)
    @Column(name = "DATE_ORG_PROMISED", length = 8)
    private Date dateOrgPromised;
    @Column(name = "PART_NUMBER", length = 50)
    private String partNumber;
    @Column(name = "PART_REVISION", length = 20)
    private String partRevision;
    @Column(name = "SUPPLIER", nullable = false, length = 30)
    private String supplier;
    @Column(name = "SITE_CODE", length = 15)
    private String siteCode;
    @Column(name = "SUPPLIER_PART_NUMBER", length = 50)
    private String supplierPartNumber;
    @Column(name = "PO_LINE_STATUS", nullable = false, length = 1)
    private String poLineStatus;
    @Column(name = "INSP_REQUIRED", length = 1)
    private String inspRequired;
    @Column(name = "PURCHASE_TYPE", nullable = false, length = 4)
    private String purchaseType;
    @Column(name = "PURCH_HEADER_NOTES_MTSN")
    private Long purchHeaderNotesMtsn;
    @Column(name = "MFG_PART_NUMBER", length = 50)
    private String mfgPartNumber;
    @Column(name = "CONTRACT_HEADER", length = 40)
    private String contractHeader;
    @Column(name = "CONTRACT_LINE_ITEM")
    private Long contractLineItem;
    @Column(name = "PRIORITY_RATING", length = 30)
    private String priorityRating;
    
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "PURCHASE_HEADER_TEXT", columnDefinition = "CLOB", nullable = true)
    private Clob purchaseHeaderTextClob;
    //NON-DB Field
    @Transient
    private String purchaseHeaderText;
    
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "PURCHASE_TEXT", columnDefinition = "CLOB", nullable = true)
    private Clob purchaseTextClob;
    //NON-DB Field
    @Transient
    private String purchaseText;
    
    @JsonSerialize(using = UTCDateSerializer.class)
    @Column(name = "PROCESS_DATE", length = 8)
    private Date processDate;
    
    public Date getProcessDate() {
        return processDate;
    }

    public void setProcessDate(Date processDate) {
        this.processDate = processDate;
    }

    public long getPoLineItemId() {
        return poLineItemId;
    }

    public void setPoLineItemId(long poLineItemId) {
        this.poLineItemId = poLineItemId;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public long getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(long releaseNum) {
        this.releaseNum = releaseNum;
    }

    public long getPoLine() {
        return poLine;
    }

    public void setPoLine(long poLine) {
        this.poLine = poLine;
    }

    public long getShipmentNum() {
        return shipmentNum;
    }

    public void setShipmentNum(long shipmentNum) {
        this.shipmentNum = shipmentNum;
    }

    public BigDecimal getShipmentQty() {
        return shipmentQty;
    }

    public void setShipmentQty(BigDecimal shipmentQty) {
        this.shipmentQty = shipmentQty;
    }

    public Date getScheduleDate() {
        return scheduleDate;
    }

    public void setScheduleDate(Date scheduleDate) {
        this.scheduleDate = scheduleDate;
    }

    public Date getDateMrpNeeded() {
        return dateMrpNeeded;
    }

    public void setDateMrpNeeded(Date dateMrpNeeded) {
        this.dateMrpNeeded = dateMrpNeeded;
    }

    public Date getDateOrgPromised() {
        return dateOrgPromised;
    }

    public void setDateOrgPromised(Date dateOrgPromised) {
        this.dateOrgPromised = dateOrgPromised;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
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

    public String getSupplierPartNumber() {
        return supplierPartNumber;
    }

    public void setSupplierPartNumber(String supplierPartNumber) {
        this.supplierPartNumber = supplierPartNumber;
    }

    public String getPoLineStatus() {
        return poLineStatus;
    }

    public void setPoLineStatus(String poLineStatus) {
        this.poLineStatus = poLineStatus;
    }

    public String getInspRequired() {
        return inspRequired;
    }

    public void setInspRequired(String inspRequired) {
        this.inspRequired = inspRequired;
    }

    public String getPurchaseType() {
        return purchaseType;
    }

    public void setPurchaseType(String purchaseType) {
        this.purchaseType = purchaseType;
    }

    public Long getPurchHeaderNotesMtsn() {
        return purchHeaderNotesMtsn;
    }

    public void setPurchHeaderNotesMtsn(Long purchHeaderNotesMtsn) {
        this.purchHeaderNotesMtsn = purchHeaderNotesMtsn;
    }

    public String getMfgPartNumber() {
        return mfgPartNumber;
    }

    public void setMfgPartNumber(String mfgPartNumber) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public String getContractHeader() {
        return contractHeader;
    }

    public void setContractHeader(String contractHeader) {
        this.contractHeader = contractHeader;
    }

    public Long getContractLineItem() {
        return contractLineItem;
    }

    public void setContractLineItem(Long contractLineItem) {
        this.contractLineItem = contractLineItem;
    }

    public String getPriorityRating() {
        return priorityRating;
    }

    public void setPriorityRating(String priorityRating) {
        this.priorityRating = priorityRating;
    }

    public Clob getPurchaseHeaderTextClob() {
        return purchaseHeaderTextClob;
    }

    public void setPurchaseHeaderTextClob(Clob purchaseHeaderTextClob)  throws SQLException {
        this.purchaseHeaderTextClob = purchaseHeaderTextClob;
        this.purchaseHeaderText = clobToString(purchaseHeaderTextClob);
    }

    public String getPurchaseHeaderText() {
        return purchaseHeaderText;
    }

    public void setPurchaseHeaderText(String purchaseHeaderText) throws SQLException {
        this.purchaseHeaderText = purchaseHeaderText;
        this.purchaseHeaderTextClob = stringToClob(purchaseHeaderText);
    }

    public Clob getPurchaseTextClob() {
        return purchaseTextClob;
    }

    public void setPurchaseTextClob(Clob purchaseTextClob)  throws SQLException {
        this.purchaseTextClob = purchaseTextClob;
         this.purchaseText = clobToString(purchaseTextClob);
    }

    public String getPurchaseText() {
        return purchaseText;
    }

    public void setPurchaseText(String purchaseText)  throws SQLException {
        this.purchaseText = purchaseText;
         this.purchaseTextClob = stringToClob(purchaseText);
    }

    @Override
    public String toString() {
        return "StgPoLineItem{" +
                "poLineItemId=" + poLineItemId +
                ", poNumber='" + poNumber + '\'' +
                ", releaseNum=" + releaseNum +
                ", poLine=" + poLine +
                ", shipmentNum=" + shipmentNum +
                ", shipmentQty=" + shipmentQty +
                ", scheduleDate=" + scheduleDate +
                ", dateMrpNeeded=" + dateMrpNeeded +
                ", dateOrgPromised=" + dateOrgPromised +
                ", partNumber='" + partNumber + '\'' +
                ", partRevision='" + partRevision + '\'' +
                ", supplier='" + supplier + '\'' +
                ", siteCode='" + siteCode + '\'' +
                ", supplierPartNumber='" + supplierPartNumber + '\'' +
                ", poLineStatus='" + poLineStatus + '\'' +
                ", inspRequired='" + inspRequired + '\'' +
                ", purchaseType='" + purchaseType + '\'' +
                ", purchHeaderNotesMtsn=" + purchHeaderNotesMtsn +
                ", mfgPartNumber='" + mfgPartNumber + '\'' +
                ", contractHeader='" + contractHeader + '\'' +
                ", contractLineItem=" + contractLineItem +
                ", priorityRating='" + priorityRating + '\'' +
                ", purchaseHeaderTextClob=" + purchaseHeaderTextClob +
                ", purchaseHeaderText='" + purchaseHeaderText + '\'' +
                ", purchaseTextClob=" + purchaseTextClob +
                ", purchaseText='" + purchaseText + '\'' +
                ", processDate=" + processDate +
                '}';
    }
}