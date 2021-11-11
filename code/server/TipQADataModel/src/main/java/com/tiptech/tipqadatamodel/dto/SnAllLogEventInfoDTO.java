// LINT_TAG 440B72525CE836BB12EE47E15F64F664821EDE7B70A28D5391B5076AA1B44A05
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

public class SnAllLogEventInfoDTO extends BaseDTO {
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
    private String intervalControlledItem;

    private Long hoursItemMasterIntControlPk;
    private BigDecimal hoursInterval;
    private BigDecimal hoursWarnAt;
    private String hoursLifeLimited;
    private BigDecimal hoursLifeLimit;
    private BigDecimal hoursLifeLimitWarnAt;

    private Long useItemMasterIntControlPk;
    private BigDecimal useInterval;
    private BigDecimal useWarnAt;
    private String useLifeLimited;
    private BigDecimal useLifeLimit;
    private BigDecimal useLifeLimitWarnAt;

    private Long gItemMasterRelSegmentPk;
    private BigDecimal segIntervalHours;
    private BigDecimal segIntervalHoursWarn;
    private BigDecimal segLifeLimitHours;
    private BigDecimal segLifeHoursWarn;
    private BigDecimal segIntervalUse;
    private BigDecimal segIntervalUseWarn;
    private BigDecimal segLifeLimitUse;
    private BigDecimal segLifeUseWarn;
    private BigDecimal segCurrentHours;
    private BigDecimal segCurrentUse;
    private BigDecimal segTotalHours;
    private BigDecimal segTotalUse;
    private Long hoursSnCustomDataPk;
    private Long useSnCustomDataPk;
    private Long SnCustomDataPk;

    private String segmentName;
    private String segmentType;
    private String segmentStyle;

    public SnAllLogEventInfoDTO(Object[] data) {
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
        setIntervalControlledItem(StringHelper.getStringValueFromQueryResult(data[index++]));
        setHoursItemMasterIntControlPk(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setHoursInterval(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setHoursWarnAt(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setHoursLifeLimited(StringHelper.getStringValueFromQueryResult(data[index++]));
        setHoursLifeLimit(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setHoursLifeLimitWarnAt(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setUseItemMasterIntControlPk(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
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
        setgItemMasterRelSegmentPk(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setSegIntervalHours(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setSegIntervalHoursWarn(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setSegLifeLimitHours(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setSegLifeHoursWarn(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setSegIntervalUse(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setSegIntervalUseWarn(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setSegLifeLimitUse(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setSegLifeUseWarn(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setSegCurrentHours(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setSegCurrentUse(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setSegTotalHours(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setSegTotalUse(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : null);
        index++;
        setHoursSnCustomDataPk(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setUseSnCustomDataPk(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setSnCustomDataPk(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setSegmentName(StringHelper.getStringValueFromQueryResult(data[index++]));
        setSegmentType(StringHelper.getStringValueFromQueryResult(data[index++]));
        setSegmentStyle(StringHelper.getStringValueFromQueryResult(data[index++]));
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

    public Long getUseItemMasterIntControlPk() {
        return useItemMasterIntControlPk;
    }

    public void setUseItemMasterIntControlPk(Long useItemMasterIntControlPk) {
        this.useItemMasterIntControlPk = useItemMasterIntControlPk;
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

    public Long getgItemMasterRelSegmentPk() {
        return gItemMasterRelSegmentPk;
    }

    public void setgItemMasterRelSegmentPk(Long gItemMasterRelSegmentPk) {
        this.gItemMasterRelSegmentPk = gItemMasterRelSegmentPk;
    }

    public BigDecimal getSegIntervalHours() {
        return segIntervalHours;
    }

    public void setSegIntervalHours(BigDecimal segIntervalHours) {
        this.segIntervalHours = segIntervalHours;
    }

    public BigDecimal getSegIntervalHoursWarn() {
        return segIntervalHoursWarn;
    }

    public void setSegIntervalHoursWarn(BigDecimal segIntervalHoursWarn) {
        this.segIntervalHoursWarn = segIntervalHoursWarn;
    }

    public BigDecimal getSegLifeLimitHours() {
        return segLifeLimitHours;
    }

    public void setSegLifeLimitHours(BigDecimal segLifeLimitHours) {
        this.segLifeLimitHours = segLifeLimitHours;
    }

    public BigDecimal getSegLifeHoursWarn() {
        return segLifeHoursWarn;
    }

    public void setSegLifeHoursWarn(BigDecimal segLifeHoursWarn) {
        this.segLifeHoursWarn = segLifeHoursWarn;
    }

    public BigDecimal getSegIntervalUse() {
        return segIntervalUse;
    }

    public void setSegIntervalUse(BigDecimal segIntervalUse) {
        this.segIntervalUse = segIntervalUse;
    }

    public BigDecimal getSegIntervalUseWarn() {
        return segIntervalUseWarn;
    }

    public void setSegIntervalUseWarn(BigDecimal segIntervalUseWarn) {
        this.segIntervalUseWarn = segIntervalUseWarn;
    }

    public BigDecimal getSegLifeLimitUse() {
        return segLifeLimitUse;
    }

    public void setSegLifeLimitUse(BigDecimal segLifeLimitUse) {
        this.segLifeLimitUse = segLifeLimitUse;
    }

    public BigDecimal getSegLifeUseWarn() {
        return segLifeUseWarn;
    }

    public void setSegLifeUseWarn(BigDecimal segLifeUseWarn) {
        this.segLifeUseWarn = segLifeUseWarn;
    }

    public BigDecimal getSegTotalHours() {
        return segTotalHours;
    }

    public void setSegTotalHours(BigDecimal segTotalHours) {
        this.segTotalHours = segTotalHours;
    }

    public BigDecimal getSegCurrentHours() {
        return segCurrentHours;
    }

    public void setSegCurrentHours(BigDecimal segCurrentHours) {
        this.segCurrentHours = segCurrentHours;
    }

    public BigDecimal getSegCurrentUse() {
        return segCurrentUse;
    }

    public void setSegCurrentUse(BigDecimal segCurrentUse) {
        this.segCurrentUse = segCurrentUse;
    }

    public BigDecimal getSegTotalUse() {
        return segTotalUse;
    }

    public void setSegTotalUse(BigDecimal segTotalUse) {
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
