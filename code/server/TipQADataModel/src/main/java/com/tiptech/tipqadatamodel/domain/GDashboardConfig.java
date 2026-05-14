// LINT_TAG 4DB519B9F517A36AED4A4C2BE130DF59E72B8D762A46FA06F2F2D77455625180
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;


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
@Table(name = "G_DASHBOARD_CONFIG")
public class GDashboardConfig extends DomainBase {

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
    @Column(name = "PERIOD", length = 10)
    private String period;
    @Column(name = "PERIOD_TYPE", length = 10)
    private String periodType;
    @Column(name = "TREND_AVERAGE", length = 10)
    private String trendAverage;
    @Column(name = "TREND_SUM", length = 10)
    private String trendSum;
    @Transient
    private String drillDownTable;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_DASHBOARD_CONFIG_PK")
    private long gDashboardConfigPk;
    @Lob
    @Column(name = "QUERY")
    private Clob query;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String rStatus;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "SCHEDULE_TYPE", length = 10)
    private String scheduleType;
    @Column(name = "SCHEDULE_INTERVAL", length = 20)
    private String scheduleInterval;
    @Column(name = "LAST_RUN_TIME", length = 7)
    private Date lastRunTime;
    @Column(name = "NEXT_START_TIME", length = 7)
    private Date nextStartTime;
    @Column(name = "TREND_LOW")
    private BigDecimal trendLow;
    @Column(name = "TREND_HIGH")
    private BigDecimal trendHigh;
    @Column(name = "POINTS_TO_PLOT", nullable = false)
    private long pointsToPlot;
    @Column(name = "POINTS_TO_SAVE", nullable = false)
    private long pointsToSave;
    @Column(name = "EXECUTE_BUSINESS_UNIT", length = 3)
    private String executeBusinessUnit;

    public GDashboardConfig() {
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

    public long getgDashboardConfigPk() {
        return gDashboardConfigPk;
    }

    public void setgDashboardConfigPk(long gDashboardConfigPk) {
        this.gDashboardConfigPk = gDashboardConfigPk;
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

    public String getExecuteBusinessUnit() {
        return executeBusinessUnit;
    }

    public void setExecuteBusinessUnit(String executeBusinessUnit) {
        this.executeBusinessUnit = executeBusinessUnit;
    }

    public String getPeriod() {
        return period;
    }

    public void setPeriod(String period) {
        this.period = period;
    }

    public String getPeriodType() {
        return periodType;
    }

    public void setPeriodType(String periodType) {
        this.periodType = periodType;
    }

    public String getTrendAverage() {
        return trendAverage;
    }

    public void setTrendAverage(String trendAverage) {
        this.trendAverage = trendAverage;
    }

    public String getTrendSum() {
        return trendSum;
    }

    public void setTrendSum(String trendSumtrendSum) {
        this.trendSum = periodType;
    }
}