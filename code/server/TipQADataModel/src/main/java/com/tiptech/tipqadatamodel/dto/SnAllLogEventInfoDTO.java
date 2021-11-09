// LINT_TAG 1B4F8E096EEF6FC1BA8D4E7407A2101726A5F7FA6F781CBA427F71AADEE39BA8
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import static java.util.Objects.isNull;

public class SnAllLogEventInfoDTO extends BaseDTO {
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
    private String intervalControlledItem;


    private Long hoursItemMasterIntControlPk;
    private Long hoursInterval;
    private Long hoursWarnAt;
    private String hoursLifeLimited;
    private Long hoursLifeLimit;
    private Long hoursLifeLimitWarnAt;

    private Long useItemMasterIntControlPk;
    private Long useInterval;
    private Long useWarnAt;
    private String useLifeLimited;
    private Long useLifeLimit;
    private Long useLifeLimitWarnAt;

    private Long gItemMasterRelSegmentPk;
    private Long segIntervalHours;
    private Long segIntervalHoursWarn;
    private Long segLifeLimitHours;
    private Long segLifeHoursWarn;
    private Long segIntervalUse;
    private Long segIntervalUseWarn;
    private Long segLifeLimitUse;
    private Long segLifeUseWarn;
    private Long segCurrentHours;
    private Long segCurrentUse;
    private Long segTotalHours;
    private Long segTotalUse;
    private Long hoursSnCustomDataPk;
    private Long useSnCustomDataPk;
    private Long SnCustomDataPk;

    private String segmentName;
    private String segmentType;
    private String segmentStyle;

    public SnAllLogEventInfoDTO(Object[] data) {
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
        setIntervalControlledItem((String) data[index++]);
        setHoursItemMasterIntControlPk(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setHoursInterval(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setHoursWarnAt(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setHoursLifeLimited((String) data[index++]);
        setHoursLifeLimit(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setHoursLifeLimitWarnAt(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setUseItemMasterIntControlPk(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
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
        setgItemMasterRelSegmentPk(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setSegIntervalHours(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setSegIntervalHoursWarn(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setSegLifeLimitHours(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setSegLifeHoursWarn(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setSegIntervalUse(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setSegIntervalUseWarn(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setSegLifeLimitUse(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setSegLifeUseWarn(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setSegCurrentHours(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setSegCurrentUse(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setSegTotalHours(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setSegTotalUse(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setHoursSnCustomDataPk(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setUseSnCustomDataPk(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setSnCustomDataPk(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setSegmentName((String) data[index++]);
        setSegmentType((String) data[index++]);
        setSegmentStyle((String) data[index++]);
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

    public String getIntervalControlledItem() {
        return intervalControlledItem;
    }

    public void setIntervalControlledItem(String intervalControlledItem) {
        this.intervalControlledItem = intervalControlledItem;
    }

    public Long getHoursItemMasterIntControlPk() {
        return hoursItemMasterIntControlPk;
    }

    public void setHoursItemMasterIntControlPk(Long hoursItemMasterIntControlPk) {
        this.hoursItemMasterIntControlPk = hoursItemMasterIntControlPk;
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

    public Long getUseItemMasterIntControlPk() {
        return useItemMasterIntControlPk;
    }

    public void setUseItemMasterIntControlPk(Long useItemMasterIntControlPk) {
        this.useItemMasterIntControlPk = useItemMasterIntControlPk;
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

    public Long getgItemMasterRelSegmentPk() {
        return gItemMasterRelSegmentPk;
    }

    public void setgItemMasterRelSegmentPk(Long gItemMasterRelSegmentPk) {
        this.gItemMasterRelSegmentPk = gItemMasterRelSegmentPk;
    }

    public Long getSegIntervalHours() {
        return segIntervalHours;
    }

    public void setSegIntervalHours(Long segIntervalHours) {
        this.segIntervalHours = segIntervalHours;
    }

    public Long getSegIntervalHoursWarn() {
        return segIntervalHoursWarn;
    }

    public void setSegIntervalHoursWarn(Long segIntervalHoursWarn) {
        this.segIntervalHoursWarn = segIntervalHoursWarn;
    }

    public Long getSegLifeLimitHours() {
        return segLifeLimitHours;
    }

    public void setSegLifeLimitHours(Long segLifeLimitHours) {
        this.segLifeLimitHours = segLifeLimitHours;
    }

    public Long getSegLifeHoursWarn() {
        return segLifeHoursWarn;
    }

    public void setSegLifeHoursWarn(Long segLifeHoursWarn) {
        this.segLifeHoursWarn = segLifeHoursWarn;
    }

    public Long getSegIntervalUse() {
        return segIntervalUse;
    }

    public void setSegIntervalUse(Long segIntervalUse) {
        this.segIntervalUse = segIntervalUse;
    }

    public Long getSegIntervalUseWarn() {
        return segIntervalUseWarn;
    }

    public void setSegIntervalUseWarn(Long segIntervalUseWarn) {
        this.segIntervalUseWarn = segIntervalUseWarn;
    }

    public Long getSegLifeLimitUse() {
        return segLifeLimitUse;
    }

    public void setSegLifeLimitUse(Long segLifeLimitUse) {
        this.segLifeLimitUse = segLifeLimitUse;
    }

    public Long getSegLifeUseWarn() {
        return segLifeUseWarn;
    }

    public void setSegLifeUseWarn(Long segLifeUseWarn) {
        this.segLifeUseWarn = segLifeUseWarn;
    }

    public Long getSegTotalHours() {
        return segTotalHours;
    }

    public void setSegTotalHours(Long segTotalHours) {
        this.segTotalHours = segTotalHours;
    }

    public Long getSegCurrentHours() {
        return segCurrentHours;
    }

    public void setSegCurrentHours(Long segCurrentHours) {
        this.segCurrentHours = segCurrentHours;
    }

    public Long getSegCurrentUse() {
        return segCurrentUse;
    }

    public void setSegCurrentUse(Long segCurrentUse) {
        this.segCurrentUse = segCurrentUse;
    }

    public Long getSegTotalUse() {
        return segTotalUse;
    }

    public void setSegTotalUse(Long segTotalUse) {
        this.segTotalUse = segTotalUse;
    }

    public Long getSnCustomDataPk() {
        return SnCustomDataPk;
    }

    public Long getHoursSnCustomDataPk() {
        return hoursSnCustomDataPk;
    }

    public void setHoursSnCustomDataPk(Long hoursSnCustomDataPk) {
        this.hoursSnCustomDataPk = hoursSnCustomDataPk;
    }

    public Long getUseSnCustomDataPk() {
        return useSnCustomDataPk;
    }

    public void setUseSnCustomDataPk(Long useSnCustomDataPk) {
        this.useSnCustomDataPk = useSnCustomDataPk;
    }

    public void setSnCustomDataPk(Long SnCustomDataPk) {
        this.SnCustomDataPk = SnCustomDataPk;
    }

    public String getSegmentName() {
        return segmentName;
    }

    public void setSegmentName(String segmentName) {
        this.segmentName = segmentName;
    }

    public String getSegmentType() {
        return segmentType;
    }

    public void setSegmentType(String segmentType) {
        this.segmentType = segmentType;
    }

    public String getSegmentStyle() {
        return segmentStyle;
    }

    public void setSegmentStyle(String segmentStyle) {
        this.segmentStyle = segmentStyle;
    }
}
