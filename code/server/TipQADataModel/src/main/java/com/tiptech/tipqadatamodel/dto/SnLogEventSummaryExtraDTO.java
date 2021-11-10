// LINT_TAG 41B8BF6873877777FFEAC12B7BE222175CAD2C3F0F5FFA9915532A98FA16FDD9
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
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
    private Long hoursInterval;
    private Long hoursWarnAt;
    private String hoursLifeLimited;
    private Long hoursLifeLimit;
    private Long hoursLifeLimitWarnAt;
    private Long useInterval;
    private Long useWarnAt;
    private String useLifeLimited;
    private Long useLifeLimit;
    private Long useLifeLimitWarnAt;

    public SnLogEventSummaryExtraDTO(Object[] data) {
        int index = 0;
        setSnLogEventSummaryPk(((Number) data[index++]).longValue());
        setPartNumber((String) data[index++]);
        setSerialNumber((String) data[index++]);
        setCurrentIntervalHours(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : BigDecimal.ZERO);
        index++;
        setTotalIntervalHours(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : BigDecimal.ZERO);
        index++;
        setCurrentIntervalUse(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : BigDecimal.ZERO);
        index++;
        setTotalIntervalUse(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : BigDecimal.ZERO);
        index++;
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
        setHoursInterval(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setHoursWarnAt(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setHoursLifeLimited((String) data[index++]);
        setHoursLifeLimit(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setHoursLifeLimitWarnAt(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setUseInterval(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setUseWarnAt(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setUseLifeLimited((String) data[index++]);
        setUseLifeLimit(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setUseLifeLimitWarnAt(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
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

    public Long getHoursInterval() {
        return hoursInterval;
    }

    public void setHoursInterval(Long hoursInterval) {
        this.hoursInterval = hoursInterval;
    }

    public Long getHoursWarnAt() {
        return hoursWarnAt;
    }

    public void setHoursWarnAt(Long hoursWarnAt) {
        this.hoursWarnAt = hoursWarnAt;
    }

    public String getHoursLifeLimited() {
        return hoursLifeLimited;
    }

    public void setHoursLifeLimited(String hoursLifeLimited) {
        this.hoursLifeLimited = hoursLifeLimited;
    }

    public Long getHoursLifeLimit() {
        return hoursLifeLimit;
    }

    public void setHoursLifeLimit(Long hoursLifeLimit) {
        this.hoursLifeLimit = hoursLifeLimit;
    }

    public Long getHoursLifeLimitWarnAt() {
        return hoursLifeLimitWarnAt;
    }

    public void setHoursLifeLimitWarnAt(Long hoursLifeLimitWarnAt) {
        this.hoursLifeLimitWarnAt = hoursLifeLimitWarnAt;
    }

    public Long getUseInterval() {
        return useInterval;
    }

    public void setUseInterval(Long useInterval) {
        this.useInterval = useInterval;
    }

    public Long getUseWarnAt() {
        return useWarnAt;
    }

    public void setUseWarnAt(Long useWarnAt) {
        this.useWarnAt = useWarnAt;
    }

    public String getUseLifeLimited() {
        return useLifeLimited;
    }

    public void setUseLifeLimited(String useLifeLimited) {
        this.useLifeLimited = useLifeLimited;
    }

    public Long getUseLifeLimit() {
        return useLifeLimit;
    }

    public void setUseLifeLimit(Long useLifeLimit) {
        this.useLifeLimit = useLifeLimit;
    }

    public Long getUseLifeLimitWarnAt() {
        return useLifeLimitWarnAt;
    }

    public void setUseLifeLimitWarnAt(Long useLifeLimitWarnAt) {
        this.useLifeLimitWarnAt = useLifeLimitWarnAt;
    }
}
