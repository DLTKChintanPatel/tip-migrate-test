// LINT_TAG B3F92030A0FCE983BECB945CC36AC5CD46A2D1E3A408F5D50EF10B09F8BF9DE8
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "SN_EVENT_HIST")
public class SnEventHist extends DomainBase {
    @Column(name = "SN_EVENT_PK", nullable = false)
    private long snEventPk;
    @Column(name = "EVENT_TYPE", nullable = false, length = 50)
    private String eventType;
    @Column(name = "DESCRIPTION", length = 255)
    private String description;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @JsonProperty("RStatus")
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "CASCADE_EVENT", nullable = false, length = 1)
    private String cascadeEvent;
    @Column(name = "INCR_INTERVAL_ITEMS", nullable = false, length = 1)
    private String incrIntervalItems;
    @Column(name = "INCR_INT_ITEM_HOURS", nullable = false, length = 1)
    private String incrIntItemHours;
    @Column(name = "INCR_INT_ITEM_USE", nullable = false, length = 1)
    private String incrIntItemUse;
    @Column(name = "RESET_INTERVAL_ITEMS", nullable = false, length = 1)
    private String resetIntervalItems;
    @Column(name = "RESET_INT_ITEM_HOURS", nullable = false, length = 1)
    private String resetIntItemHours;
    @Column(name = "RESET_INT_ITEM_USE", nullable = false, length = 1)
    private String resetIntItemUse;
    @Column(name = "INCR_USE_SEG_ADV_INTERVAL", nullable = false, length = 1)
    private String incrUseSegAdvInterval;
    @Column(name = "INCR_USE_SEG_RESET_INTERVAL", nullable = false, length = 1)
    private String incrUseSegResetInterval;
    @Column(name = "INCR_HOURS_SEG_ADV_INTERVAL", nullable = false, length = 1)
    private String incrHoursSegAdvInterval;
    @Column(name = "INCR_HOURS_SEG_RESET_INTERVAL", nullable = false, length = 1)
    private String incrHoursSegResetInterval;
    @Column(name = "WHO_MODIFIED", nullable = false, length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", nullable = false, length = 7)
    private Date dateModified;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "UI_CONFIG_WIDTH")
    private Long uiConfigWidth;
    @Column(name = "UI_CONFIG_HEIGHT")
    private Long uiConfigHeight;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "SN_EVENT_HIST_PK")
    private long snEventHistPk;

    public long getSnEventHistPk() {
        return snEventHistPk;
    }

    public void setSnEventHistPk(long snEventHistPk) {
        this.snEventHistPk = snEventHistPk;
    }

    public Long getUiConfigHeight() {
        return uiConfigHeight;
    }

    public void setUiConfigHeight(Long uiConfigHeight) {
        this.uiConfigHeight = uiConfigHeight;
    }

    public Long getUiConfigWidth() {
        return uiConfigWidth;
    }

    public void setUiConfigWidth(Long uiConfigWidth) {
        this.uiConfigWidth = uiConfigWidth;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }


    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getIncrHoursSegResetInterval() {
        return incrHoursSegResetInterval;
    }

    public void setIncrHoursSegResetInterval(String incrHoursSegResetInterval) {
        this.incrHoursSegResetInterval = incrHoursSegResetInterval;
    }

    public String getIncrHoursSegAdvInterval() {
        return incrHoursSegAdvInterval;
    }

    public void setIncrHoursSegAdvInterval(String incrHoursSegAdvInterval) {
        this.incrHoursSegAdvInterval = incrHoursSegAdvInterval;
    }

    public String getIncrUseSegResetInterval() {
        return incrUseSegResetInterval;
    }

    public void setIncrUseSegResetInterval(String incrUseSegResetInterval) {
        this.incrUseSegResetInterval = incrUseSegResetInterval;
    }

    public String getIncrUseSegAdvInterval() {
        return incrUseSegAdvInterval;
    }

    public void setIncrUseSegAdvInterval(String incrUseSegAdvInterval) {
        this.incrUseSegAdvInterval = incrUseSegAdvInterval;
    }

    public String getResetIntItemUse() {
        return resetIntItemUse;
    }

    public void setResetIntItemUse(String resetIntItemUse) {
        this.resetIntItemUse = resetIntItemUse;
    }

    public String getResetIntItemHours() {
        return resetIntItemHours;
    }

    public void setResetIntItemHours(String resetIntItemHours) {
        this.resetIntItemHours = resetIntItemHours;
    }

    public String getResetIntervalItems() {
        return resetIntervalItems;
    }

    public void setResetIntervalItems(String resetIntervalItems) {
        this.resetIntervalItems = resetIntervalItems;
    }

    public String getIncrIntItemUse() {
        return incrIntItemUse;
    }

    public void setIncrIntItemUse(String incrIntItemUse) {
        this.incrIntItemUse = incrIntItemUse;
    }

    public String getIncrIntItemHours() {
        return incrIntItemHours;
    }

    public void setIncrIntItemHours(String incrIntItemHours) {
        this.incrIntItemHours = incrIntItemHours;
    }

    public String getIncrIntervalItems() {
        return incrIntervalItems;
    }

    public void setIncrIntervalItems(String incrIntervalItems) {
        this.incrIntervalItems = incrIntervalItems;
    }

    public String getCascadeEvent() {
        return cascadeEvent;
    }

    public void setCascadeEvent(String cascadeEvent) {
        this.cascadeEvent = cascadeEvent;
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


    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getEventType() {
        return eventType;
    }

    public void setEventType(String eventType) {
        this.eventType = eventType;
    }

    public long getSnEventPk() {
        return snEventPk;
    }

    public void setSnEventPk(long snEventPk) {
        this.snEventPk = snEventPk;
    }

    public SnEventHist() {
    }
}