package com.tiptech.tipqadatamodel.domain;

/**
 * Summary table for Shop Floor Execution custom data in normalized format for pagination.
 * This table stores custom data captures as individual rows (one per custom data element)
 * for quick retrieval in shop floor execution lists.
 */
public class SnCustomDataSummary extends DomainBase {

    private long snCustomDataSummaryPk;
    private String businessUnit;
    private long snsn;
    private String batchNumber;
    private String elementId;
    private String displayName;
    private String elementValue;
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
