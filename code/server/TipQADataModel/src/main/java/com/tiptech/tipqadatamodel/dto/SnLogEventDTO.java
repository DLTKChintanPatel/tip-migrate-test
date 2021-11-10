// LINT_TAG DEE48CE53CED37ADE83A3C7A599BE1B11D9D8E736CDAD84995E4DBEB3A37A20C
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

public class SnLogEventDTO extends BaseDTO {
    private long snLogEventPk;
    private String uuid;
    private String partNumber;
    private String serialNumber;
    private String workOrder;
    private String eventType;
    private long eventRevision;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date eventDate;
    private BigDecimal intervalItemHours;
    private String incrIntervalItemUse;
    private Long commentsMtsn;
    private long attachmentGrp;
    private String businessUnit;
    @JsonProperty("RStatus")
    private String RStatus;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private long revision;
    private long snEventPk;
    private String eventBusinessUnit;
    private String eventDescription;
    private String cascadeEvent;
    private String incrIntervalItems;
    private String incrIntItemHours;
    private String incrIntItemUse;
    private String resetIntervalItems;
    private String resetIntItemHours;
    private String resetIntItemUse;
    private String incrUseSegAdvInterval;
    private String incrUseSegResetInterval;
    private String incrHoursSegAdvInterval;
    private String incrHoursSegResetInterval;
    private BigDecimal currentIntervalHours;
    private BigDecimal totalIntervalHours;
    private BigDecimal currentIntervalUse;
    private BigDecimal totalIntervalUse;

    public SnLogEventDTO () {
        super();
    }

    public SnLogEventDTO(Object[] data) {
        int index = 0;
        setSnLogEventPk(((Number) data[index++]).longValue());
        setUuid(StringHelper.getStringValueFromQueryResult(data[index++]));
        setPartNumber(StringHelper.getStringValueFromQueryResult(data[index++]));
        setSerialNumber(StringHelper.getStringValueFromQueryResult(data[index++]));
        setWorkOrder(StringHelper.getStringValueFromQueryResult(data[index++]));
        setEventType(StringHelper.getStringValueFromQueryResult(data[index++]));
        setEventRevision(((Number) data[index++]).longValue());
        setEventDate((Date) data[index++]);
        setIntervalItemHours(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : BigDecimal.ZERO);
        index++;
        setIncrIntervalItemUse(StringHelper.getStringValueFromQueryResult(data[index++]));
        setBusinessUnit(StringHelper.getStringValueFromQueryResult(data[index++]));
        setRStatus(StringHelper.getStringValueFromQueryResult(data[index++]));
        setWhoModified(StringHelper.getStringValueFromQueryResult(data[index++]));
        setDateModified((Date) data[index++]);
        setRevision(((Number) data[index++]).longValue());
        setSnEventPk(((Number) data[index++]).longValue());
        setEventBusinessUnit(StringHelper.getStringValueFromQueryResult(data[index++]));
        setEventDescription(StringHelper.getStringValueFromQueryResult(data[index++]));
        setCascadeEvent(StringHelper.getStringValueFromQueryResult(data[index++]));
        setIncrIntervalItems(StringHelper.getStringValueFromQueryResult(data[index++]));
        setIncrIntItemHours(StringHelper.getStringValueFromQueryResult(data[index++]));
        setIncrIntItemUse(StringHelper.getStringValueFromQueryResult(data[index++]));
        setResetIntervalItems(StringHelper.getStringValueFromQueryResult(data[index++]));
        setResetIntItemHours(StringHelper.getStringValueFromQueryResult(data[index++]));
        setResetIntItemUse(StringHelper.getStringValueFromQueryResult(data[index++]));
        setIncrUseSegAdvInterval(StringHelper.getStringValueFromQueryResult(data[index++]));
        setIncrUseSegResetInterval(StringHelper.getStringValueFromQueryResult(data[index++]));
        setIncrHoursSegAdvInterval(StringHelper.getStringValueFromQueryResult(data[index++]));
        setIncrHoursSegResetInterval(StringHelper.getStringValueFromQueryResult(data[index++]));
        setCurrentIntervalHours(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : BigDecimal.ZERO);
        index++;
        setTotalIntervalHours(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : BigDecimal.ZERO);
        index++;
        setCurrentIntervalUse(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : BigDecimal.ZERO);
        index++;
        setTotalIntervalUse(!isNull(data[index]) ? new BigDecimal(((Number) data[index]).toString()) : BigDecimal.ZERO);
        index++;
        setCommentsMtsn(!isNull(data[index]) ? ((Number) data[index]).longValue() : null);
        index++;
        setAttachmentGrp(((Number) data[index++]).longValue());
    }

    public long getSnLogEventPk() {
        return snLogEventPk;
    }

    public void setSnLogEventPk(long snLogEventPk) {
        this.snLogEventPk = snLogEventPk;
    }

    public String getUuid() {
        return uuid;
    }

    public void setUuid(String uuid) {
        this.uuid = uuid;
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

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getEventType() {
        return eventType;
    }

    public void setEventType(String eventType) {
        this.eventType = eventType;
    }

    public long getEventRevision() {
        return eventRevision;
    }

    public void setEventRevision(long eventRevision) {
        this.eventRevision = eventRevision;
    }

    public Date getEventDate() {
        return eventDate;
    }

    public void setEventDate(Date eventDate) {
        this.eventDate = eventDate;
    }

    public BigDecimal getIntervalItemHours() {
        return intervalItemHours;
    }

    public void setIntervalItemHours(BigDecimal intervalItemHours) {
        this.intervalItemHours = intervalItemHours;
    }

    public String getIncrIntervalItemUse() {
        return incrIntervalItemUse;
    }

    public void setIncrIntervalItemUse(String incrIntervalItemUse) {
        this.incrIntervalItemUse = incrIntervalItemUse;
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

    public long getSnEventPk() {
        return snEventPk;
    }

    public void setSnEventPk(long snEventPk) {
        this.snEventPk = snEventPk;
    }

    public String getEventBusinessUnit() {
        return eventBusinessUnit;
    }

    public void setEventBusinessUnit(String eventBusinessUnit) {
        this.eventBusinessUnit = eventBusinessUnit;
    }

    public String getEventDescription() {
        return eventDescription;
    }

    public void setEventDescription(String eventDescription) {
        this.eventDescription = eventDescription;
    }

    public String getCascadeEvent() {
        return cascadeEvent;
    }

    public void setCascadeEvent(String cascadeEvent) {
        this.cascadeEvent = cascadeEvent;
    }

    public String getIncrIntervalItems() {
        return incrIntervalItems;
    }

    public void setIncrIntervalItems(String incrIntervalItems) {
        this.incrIntervalItems = incrIntervalItems;
    }

    public String getIncrIntItemHours() {
        return incrIntItemHours;
    }

    public void setIncrIntItemHours(String incrIntItemHours) {
        this.incrIntItemHours = incrIntItemHours;
    }

    public String getIncrIntItemUse() {
        return incrIntItemUse;
    }

    public void setIncrIntItemUse(String incrIntItemUse) {
        this.incrIntItemUse = incrIntItemUse;
    }

    public String getResetIntervalItems() {
        return resetIntervalItems;
    }

    public void setResetIntervalItems(String resetIntervalItems) {
        this.resetIntervalItems = resetIntervalItems;
    }

    public String getResetIntItemHours() {
        return resetIntItemHours;
    }

    public void setResetIntItemHours(String resetIntItemHours) {
        this.resetIntItemHours = resetIntItemHours;
    }

    public String getResetIntItemUse() {
        return resetIntItemUse;
    }

    public void setResetIntItemUse(String resetIntItemUse) {
        this.resetIntItemUse = resetIntItemUse;
    }

    public String getIncrUseSegAdvInterval() {
        return incrUseSegAdvInterval;
    }

    public void setIncrUseSegAdvInterval(String incrUseSegAdvInterval) {
        this.incrUseSegAdvInterval = incrUseSegAdvInterval;
    }

    public String getIncrUseSegResetInterval() {
        return incrUseSegResetInterval;
    }

    public void setIncrUseSegResetInterval(String incrUseSegResetInterval) {
        this.incrUseSegResetInterval = incrUseSegResetInterval;
    }

    public String getIncrHoursSegAdvInterval() {
        return incrHoursSegAdvInterval;
    }

    public void setIncrHoursSegAdvInterval(String incrHoursSegAdvInterval) {
        this.incrHoursSegAdvInterval = incrHoursSegAdvInterval;
    }

    public String getIncrHoursSegResetInterval() {
        return incrHoursSegResetInterval;
    }

    public void setIncrHoursSegResetInterval(String incrHoursSegResetInterval) {
        this.incrHoursSegResetInterval = incrHoursSegResetInterval;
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

    public Long getCommentsMtsn() {
        return commentsMtsn;
    }

    public void setCommentsMtsn(Long commentsMtsn) {
        this.commentsMtsn = commentsMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }
}
