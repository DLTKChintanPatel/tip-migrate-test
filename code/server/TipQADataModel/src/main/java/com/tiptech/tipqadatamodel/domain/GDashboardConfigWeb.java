// LINT_TAG 5F2DE68096896FFEB388D5EC5B77DDD983EDB6696ECB2B323FC6F7370B53961D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.sql.Clob;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author prashant
 */
@Entity
@Table(name = "G_DASHBOARD_CONFIG_WEB")
public class GDashboardConfigWeb extends DomainBase {

    @Column(name = "ITEM_ID", nullable = false)
    private long itemId;
    @Column(name = "DESCRIPTION", length = 50)
    private String description;
    @Column(name = "ALERT_HIGH")
    private Long alertHigh;
    @Column(name = "ALERT_LOW")
    private Long alertLow;
    @Column(name = "ALARM_HIGH")
    private Long alarmHigh;
    @Column(name = "ALARM_LOW")
    private Long alarmLow;
    @Transient
    private String drillDownTable;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_DASHBOARD_CONFIG_WEB_PK")
    private long gDashboardConfigWebPk;
    @Lob
    @Column(name = "QUERY")
    private Clob query;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String rStatus;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "SCHEDULE_TYPE", length = 10)
    private String scheduleType;
    @Column(name = "SCHEDULE_INTERVAL", length = 20)
    private String scheduleInterval;
    @Column(name = "SCHEDULE_INTERVAL_TIME", length = 10)
    private String scheduleIntervalTime;
    @Column(name = "LAST_RUN_TIME", length = 7)
    private Date lastRunTime;
    @Column(name = "NEXT_START_TIME", length = 7)
    private Date nextStartTime;
    @Transient
    private String aggregateFunction;
    @Transient
    private String aggregateColumn;
    @Column(name = "TREND_LOW")
    private BigDecimal trendLow;
    @Column(name = "TREND_HIGH")
    private BigDecimal trendHigh;
    @Column(name = "POINTS_TO_PLOT", nullable = false)
    private long pointsToPlot;
    @Column(name = "POINTS_TO_SAVE", nullable = false)
    private long pointsToSave;
    @Column(name = "IS_DEFINED", nullable = false, length = 1)
    private String isDefined;
    @Column(name = "EXECUTE_BUSINESS_UNIT", length = 3)
    private String executeBusinessUnit;
    @Column(name = "HIGH_ALERT_NOTI_TEMPLATE_PK")
    private Long highAlertNotiTemplatePk;
    @Column(name = "LOW_ALERT_NOTI_TEMPLATE_PK")
    private Long lowAlertNotiTemplatePk;

    public GDashboardConfigWeb() {
        super();
    }
    
    public long getItemId() {
        return itemId;
    }

    public void setItemId(long itemId) {
        this.itemId = itemId;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Long getAlertHigh() {
        return alertHigh;
    }

    public void setAlertHigh(Long alertHigh) {
        this.alertHigh = alertHigh;
    }

    public Long getAlertLow() {
        return alertLow;
    }

    public void setAlertLow(Long alertLow) {
        this.alertLow = alertLow;
    }

    public Long getAlarmHigh() {
        return alarmHigh;
    }

    public void setAlarmHigh(Long alarmHigh) {
        this.alarmHigh = alarmHigh;
    }

    public Long getAlarmLow() {
        return alarmLow;
    }

    public void setAlarmLow(Long alarmLow) {
        this.alarmLow = alarmLow;
    }

    public String getDrilldownTable() {
        return drillDownTable;
    }

    public void setDrilldownTable(String drillDownTable) {
        this.drillDownTable = drillDownTable;
    }

    public long getgDashboardConfigWebPk() {
        return gDashboardConfigWebPk;
    }

    public void setgDashboardConfigWebPk(long gDashboardConfigWebPk) {
        this.gDashboardConfigWebPk = gDashboardConfigWebPk;
    }

    public Clob getQuery() {
        return query;
    }

    public void setQuery(Clob query) {
        this.query = query;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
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

    public String getScheduleType() {
        return scheduleType;
    }

    public void setScheduleType(String scheduleType) {
        this.scheduleType = scheduleType;
    }

    public String getScheduleInterval() {
        return scheduleInterval;
    }

    public void setScheduleInterval(String scheduleInterval) {
        this.scheduleInterval = scheduleInterval;
    }

    public String getScheduleIntervalTime() {
        return scheduleIntervalTime;
    }

    public void setScheduleIntervalTime(String scheduleIntervalTime) {
        this.scheduleIntervalTime = scheduleIntervalTime;
    }

    public Date getLastRunTime() {
        return lastRunTime;
    }

    public void setLastRunTime(Date lastRunTime) {
        this.lastRunTime = lastRunTime;
    }

    public Date getNextStartTime() {
        return nextStartTime;
    }

    public void setNextStartTime(Date nextStartTime) {
        this.nextStartTime = nextStartTime;
    }

    public String getAggregateFunction() {
        return aggregateFunction;
    }

    public void setAggregateFunction(String aggregateFunction) {
        this.aggregateFunction = aggregateFunction;
    }

    public String getAggregateColumn() {
        return aggregateColumn;
    }

    public void setAggregateColumn(String aggregateColumn) {
        this.aggregateColumn = aggregateColumn;
    }

    public String getDrillDownTable() {
        return drillDownTable;
    }

    public void setDrillDownTable(String drillDownTable) {
        this.drillDownTable = drillDownTable;
    }

    public BigDecimal getTrendLow() {
        return trendLow;
    }

    public void setTrendLow(BigDecimal trendLow) {
        this.trendLow = trendLow;
    }

    public BigDecimal getTrendHigh() {
        return trendHigh;
    }

    public void setTrendHigh(BigDecimal trendHigh) {
        this.trendHigh = trendHigh;
    }

    public long getPointsToPlot() {
        return pointsToPlot;
    }

    public void setPointsToPlot(long pointsToPlot) {
        this.pointsToPlot = pointsToPlot;
    }

    public long getPointsToSave() {
        return pointsToSave;
    }

    public void setPointsToSave(long pointsToSave) {
        this.pointsToSave = pointsToSave;
    }

    public String getIsDefined() {
        return isDefined;
    }

    public void setIsDefined(String isDefined) {
        this.isDefined = isDefined;
    }

    public String getExecuteBusinessUnit() {
        return executeBusinessUnit;
    }

    public void setExecuteBusinessUnit(String executeBusinessUnit) {
        this.executeBusinessUnit = executeBusinessUnit;
    }

    public Long getHighAlertNotiTemplatePk() {
        return highAlertNotiTemplatePk;
    }

    public void setHighAlertNotiTemplatePk(Long highAlertNotiTemplatePk) {
        this.highAlertNotiTemplatePk = highAlertNotiTemplatePk;
    }

    public Long getLowAlertNotiTemplatePk() {
        return lowAlertNotiTemplatePk;
    }

    public void setLowAlertNotiTemplatePk(Long lowAlertNotiTemplatePk) {
        this.lowAlertNotiTemplatePk = lowAlertNotiTemplatePk;
    }
}