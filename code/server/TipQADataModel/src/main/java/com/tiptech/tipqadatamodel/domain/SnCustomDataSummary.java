package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 * Summary table for Shop Floor Execution custom data in normalized format for pagination.
 * This table stores custom data captures as individual rows (one per custom data element)
 * for quick retrieval in shop floor execution lists.
 */
@Entity
@Table(name = "SN_CUSTOM_DATA_SUMMARY")
public class SnCustomDataSummary extends DomainBase {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "SN_CUSTOM_DATA_SUMMARY_PK")
    private long snCustomDataSummaryPk;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "SNSN", nullable = false)
    private long snsn;
    @Column(name = "BATCH_NUMBER", length = 3)
    private String batchNumber;
    @Column(name = "ELEMENT_ID", nullable = false, length = 60)
    private String elementId;
    @Column(name = "DISPLAY_NAME", length = 100)
    private String displayName;
    @Column(name = "ELEMENT_VALUE", length = 255)
    private String elementValue;
    @Column(name = "DATA_TYPE", length = 10)
    private String dataType;

    public long getSnCustomDataSummaryPk() {
        return snCustomDataSummaryPk;
    }

    public void setSnCustomDataSummaryPk(long snCustomDataSummaryPk) {
        this.snCustomDataSummaryPk = snCustomDataSummaryPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getSnsn() {
        return snsn;
    }

    public void setSnsn(long snsn) {
        this.snsn = snsn;
    }

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    public String getElementId() {
        return elementId;
    }

    public void setElementId(String elementId) {
        this.elementId = elementId;
    }

    public String getDisplayName() {
        return displayName;
    }

    public void setDisplayName(String displayName) {
        this.displayName = displayName;
    }

    public String getElementValue() {
        return elementValue;
    }

    public void setElementValue(String elementValue) {
        this.elementValue = elementValue;
    }

    public String getDataType() {
        return dataType;
    }

    public void setDataType(String dataType) {
        this.dataType = dataType;
    }
}