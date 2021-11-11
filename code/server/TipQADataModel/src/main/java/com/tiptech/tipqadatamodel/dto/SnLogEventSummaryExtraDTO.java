// LINT_TAG 6CE5F720DF9403476089C76881C9052E34E7EE21CB59D27E157DDAFC2ABD53D2
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

import static java.util.Objects.isNull;

public class SnLogEventSummaryExtraDTO extends BaseDTO {
    private long snLogEventSummaryPk;
    private String partNumber;
    private String serialNumber;
    private BigDecimal currentIntervalHours;
    private BigDecimal totalIntervalHours;
    private BigDecimal currentIntervalUse;
    private BigDecimal totalIntervalUse;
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
    private BigDecimal hoursInterval;
    private BigDecimal hoursWarnAt;
    private String hoursLifeLimited;
    private BigDecimal hoursLifeLimit;
    private BigDecimal hoursLifeLimitWarnAt;
    private BigDecimal useInterval;
    private BigDecimal useWarnAt;
    private String useLifeLimited;
    private BigDecimal useLifeLimit;
    private BigDecimal useLifeLimitWarnAt;

    public SnLogEventSummaryExtraDTO(Object[] data) {
        int index = 0;
        setSnLogEventSummaryPk(((Number) data[index++]).longValue());
        setPartNumber(StringHelper.getStringValueFromQueryResult(data[index++]));
        setSerialNumber(StringHelper.getStringValueFromQueryResult(data[index++]));
        setCurrentIntervalHours(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : BigDecimal.ZERO);
        index++;
        setTotalIntervalHours(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : BigDecimal.ZERO);
        index++;
        setCurrentIntervalUse(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : BigDecimal.ZERO);
        index++;
        setTotalIntervalUse(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : BigDecimal.ZERO);
        index++;
        setBusinessUnit(StringHelper.getStringValueFromQueryResult(data[index++]));
        setRStatus(StringHelper.getStringValueFromQueryResult(data[index++]));
        setWhoModified(StringHelper.getStringValueFromQueryResult(data[index++]));
        setDateModified((Date) data[index++]);
        setRevision(((Number) data[index++]).longValue());
        setPartDesc(StringHelper.getStringValueFromQueryResult(data[index++]));
        setTraceBySerialNumber(StringHelper.getStringValueFromQueryResult(data[index++]));
        setPartPlanner(StringHelper.getStringValueFromQueryResult(data[index++]));
        setCommRefNum(StringHelper.getStringValueFromQueryResult(data[index++]));
        setProdGroup(StringHelper.getStringValueFromQueryResult(data[index++]));
        setIntervalControlledItem(StringHelper.getStringValueFromQueryResult(data[index++]));
        setHoursInterval(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setHoursWarnAt(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setHoursLifeLimited(StringHelper.getStringValueFromQueryResult(data[index++]));
        setHoursLifeLimit(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setHoursLifeLimitWarnAt(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setUseInterval(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setUseWarnAt(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setUseLifeLimited(StringHelper.getStringValueFromQueryResult(data[index++]));
        setUseLifeLimit(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setUseLifeLimitWarnAt(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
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

    public BigDecimal getCurrentIntervalHours() {
        return currentIntervalHours;
    }

    public void setCurrentIntervalHours(BigDecimal currentIntervalHours) {
        this.currentIntervalHours = currentIntervalHours;
    }

    public BigDecimal getTotalIntervalHours() {
        return totalIntervalHours;
    }

    public void setTotalIntervalHours(BigDecimal totalIntervalHours) {
        this.totalIntervalHours = totalIntervalHours;
    }

    public BigDecimal getCurrentIntervalUse() {
        return currentIntervalUse;
    }

    public void setCurrentIntervalUse(BigDecimal currentIntervalUse) {
        this.currentIntervalUse = currentIntervalUse;
    }

    public BigDecimal getTotalIntervalUse() {
        return totalIntervalUse;
    }

    public void setTotalIntervalUse(BigDecimal totalIntervalUse) {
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

    public BigDecimal getHoursInterval() {
        return hoursInterval;
    }

    public void setHoursInterval(BigDecimal hoursInterval) {
        this.hoursInterval = hoursInterval;
    }

    public BigDecimal getHoursWarnAt() {
        return hoursWarnAt;
    }

    public void setHoursWarnAt(BigDecimal hoursWarnAt) {
        this.hoursWarnAt = hoursWarnAt;
    }

    public String getHoursLifeLimited() {
        return hoursLifeLimited;
    }

    public void setHoursLifeLimited(String hoursLifeLimited) {
        this.hoursLifeLimited = hoursLifeLimited;
    }

    public BigDecimal getHoursLifeLimit() {
        return hoursLifeLimit;
    }

    public void setHoursLifeLimit(BigDecimal hoursLifeLimit) {
        this.hoursLifeLimit = hoursLifeLimit;
    }

    public BigDecimal getHoursLifeLimitWarnAt() {
        return hoursLifeLimitWarnAt;
    }

    public void setHoursLifeLimitWarnAt(BigDecimal hoursLifeLimitWarnAt) {
        this.hoursLifeLimitWarnAt = hoursLifeLimitWarnAt;
    }

    public BigDecimal getUseInterval() {
        return useInterval;
    }

    public void setUseInterval(BigDecimal useInterval) {
        this.useInterval = useInterval;
    }

    public BigDecimal getUseWarnAt() {
        return useWarnAt;
    }

    public void setUseWarnAt(BigDecimal useWarnAt) {
        this.useWarnAt = useWarnAt;
    }

    public String getUseLifeLimited() {
        return useLifeLimited;
    }

    public void setUseLifeLimited(String useLifeLimited) {
        this.useLifeLimited = useLifeLimited;
    }

    public BigDecimal getUseLifeLimit() {
        return useLifeLimit;
    }

    public void setUseLifeLimit(BigDecimal useLifeLimit) {
        this.useLifeLimit = useLifeLimit;
    }

    public BigDecimal getUseLifeLimitWarnAt() {
        return useLifeLimitWarnAt;
    }

    public void setUseLifeLimitWarnAt(BigDecimal useLifeLimitWarnAt) {
        this.useLifeLimitWarnAt = useLifeLimitWarnAt;
    }
}
