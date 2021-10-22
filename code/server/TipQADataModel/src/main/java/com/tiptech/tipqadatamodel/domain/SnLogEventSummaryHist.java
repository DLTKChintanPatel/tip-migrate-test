// LINT_TAG 33600413F9077795305761D1420A46A1FD9AA4908417AD9F7576DFD637C5F975
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class SnLogEventSummaryHist extends DomainBase {
    private long snLogEventSummaryHistPk;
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

    public SnLogEventSummaryHist() {
    }

    public long getSnLogEventSummaryHistPk() {
        return snLogEventSummaryHistPk;
    }

    public void setSnLogEventSummaryHistPk(long snLogEventSummaryHistPk) {
        this.snLogEventSummaryHistPk = snLogEventSummaryHistPk;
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
