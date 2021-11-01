// LINT_TAG 7CBB9DB79EDC21287EBAA1F426265F22B32B097A7078A2023E67158CBF508773
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class SnLogEventSummaryDTO extends BaseDTO {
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
    private String partDesc;
    private String traceBySerialNumber;
    private String partPlanner;
    private String commRefNum;
    private String prodGroup;
    private String intervalControlledItem;

    public SnLogEventSummaryDTO(Object[] data) {
        int index = 0;
        setSnLogEventSummaryPk(((Number) data[index++]).longValue());
        setPartNumber((String) data[index++]);
        setSerialNumber((String) data[index++]);
        setCurrentIntervalHours(((Number) data[index++]).longValue());
        setTotalIntervalHours(((Number) data[index++]).longValue());
        setCurrentIntervalUse(((Number) data[index++]).longValue());
        setTotalIntervalUse(((Number) data[index++]).longValue());
        setBusinessUnit((String) data[index++]);
        setRStatus((String) data[index++]);
        setWhoModified((String) data[index++]);
        setDateModified((Date) data[index++]);
        setRevision(((Number) data[index++]).longValue());
        setPartDesc((String) data[index++]);
        setTraceBySerialNumber((String) data[index++]);
        setPartPlanner((String) data[index++]);
        setCommRefNum((String) data[index++]);
        setProdGroup((String) data[index++]);
        setIntervalControlledItem((String) data[index++]);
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

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getTraceBySerialNumber() {
        return traceBySerialNumber;
    }

    public void setTraceBySerialNumber(String traceBySerialNumber) {
        this.traceBySerialNumber = traceBySerialNumber;
    }

    public String getPartPlanner() {
        return partPlanner;
    }

    public void setPartPlanner(String partPlanner) {
        this.partPlanner = partPlanner;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getProdGroup() {
        return prodGroup;
    }

    public void setProdGroup(String prodGroup) {
        this.prodGroup = prodGroup;
    }

    public String getIntervalControlledItem() {
        return intervalControlledItem;
    }

    public void setIntervalControlledItem(String intervalControlledItem) {
        this.intervalControlledItem = intervalControlledItem;
    }
}
