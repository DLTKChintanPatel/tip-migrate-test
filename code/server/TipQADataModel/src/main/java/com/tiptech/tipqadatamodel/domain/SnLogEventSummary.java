// LINT_TAG 7BC9C4887E57C9DFD2A1A34DC88FE8C07F7A1D0544EF60A03BF4F662E84CE27F
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class SnLogEventSummary extends DomainBase {
    private long snLogEventSummaryPk;
    private String partNumber;
    private String serialNumber;
    private long currentIntervalHours;
    private long totalIntervalHours;
    private long currentIntervalUse;
    private long totalIntervalUse;
    private String businessUnit;
    @JsonProperty("RStatus")
    private String RStatus;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private long revision;

    public SnLogEventSummary() {
    }

    public long getSnLogEventSummaryPk() {
        return snLogEventSummaryPk;
    }

    public void setSnLogEventSummaryPk(long snLogEventSummaryPk) {
        this.snLogEventSummaryPk = snLogEventSummaryPk;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public long getCurrentIntervalHours() {
        return currentIntervalHours;
    }

    public void setCurrentIntervalHours(long currentIntervalHours) {
        this.currentIntervalHours = currentIntervalHours;
    }

    public long getTotalIntervalHours() {
        return totalIntervalHours;
    }

    public void setTotalIntervalHours(long totalIntervalHours) {
        this.totalIntervalHours = totalIntervalHours;
    }

    public long getCurrentIntervalUse() {
        return currentIntervalUse;
    }

    public void setCurrentIntervalUse(long currentIntervalUse) {
        this.currentIntervalUse = currentIntervalUse;
    }

    public long getTotalIntervalUse() {
        return totalIntervalUse;
    }

    public void setTotalIntervalUse(long totalIntervalUse) {
        this.totalIntervalUse = totalIntervalUse;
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

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }
}
