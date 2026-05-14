// LINT_TAG 507987417D0D15CF0E9C40A713E48CCB28DEB642D85CA415A15F44E6F2641D4F
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "SN_LOG_EVENT_HIST")
public class SnLogEventHist extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "SN_LOG_EVENT_HIST_PK")
    private long snLogEventHistPk;
    @Column(name = "SN_LOG_EVENT_PK", nullable = false)
    private long snLogEventPk;
    @Column(name = "UUID", nullable = false, length = 36)
    private String uuid;
    @Column(name = "PART_NUMBER", nullable = false, length = 50)
    private String partNumber;
    @Column(name = "SERIAL_NUMBER", nullable = false, length = 40)
    private String serialNumber;
    @Column(name = "WORK_ORDER", length = 50)
    private String workOrder;
    @Column(name = "EVENT_TYPE", nullable = false, length = 50)
    private String eventType;
    @Column(name = "EVENT_REVISION", nullable = false)
    private long eventRevision;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "EVENT_DATE", nullable = false, length = 7)
    private Date eventDate;
    @Column(name = "INTERVAL_ITEM_HOURS", nullable = false)
    private BigDecimal intervalItemHours;
    @Column(name = "INCR_INTERVAL_ITEM_USE", nullable = false, length = 1)
    private String incrIntervalItemUse;
    @Column(name = "COMMENTS_MTSN")
    private Long commentsMtsn;
    @Column(name = "ATTACHMENT_GRP", nullable = false)
    private long attachmentGrp;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @JsonProperty("RStatus")
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "WHO_MODIFIED", nullable = false, length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", nullable = false, length = 7)
    private Date dateModified;
    @Column(name = "REVISION", nullable = false)
    private long revision;

    public SnLogEventHist() {
    }

    public long getSnLogEventHistPk() {
        return snLogEventHistPk;
    }

    public void setSnLogEventHistPk(long snLogEventHistPk) {
        this.snLogEventHistPk = snLogEventHistPk;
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