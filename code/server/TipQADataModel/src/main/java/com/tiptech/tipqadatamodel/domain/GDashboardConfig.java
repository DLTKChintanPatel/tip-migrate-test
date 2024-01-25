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

/**
 *
 * @author prashant
 */
public class GDashboardConfig extends DomainBase {

    private long itemId;
    private String description;
    private Long alertHigh;
    private Long alertLow;
    private Long alarmHigh;
    private Long alarmLow;
    private String period;
    private String periodType;
    private String trendAverage;
    private String trendSum;
    private String drillDownTable;
    private long gDashboardConfigPk;
    private Clob query;
    private String rStatus;
    private String whoModified;
    private Date dateModified;
    private String scheduleType;
    private String scheduleInterval;
    private Date lastRunTime;
    private Date nextStartTime;
    private BigDecimal trendLow;
    private BigDecimal trendHigh;
    private long pointsToPlot;
    private long pointsToSave;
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
