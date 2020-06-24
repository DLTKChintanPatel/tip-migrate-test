// LINT_TAG CDCF87D8DACCF18BA3BF80D687B1B481257DFDF614346FD196763984B946F40B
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
public class GDashboardConfigWeb extends DomainBase {

    private long itemId;
    private String description;
    private long alertHigh;
    private long alertLow;
    private long alarmHigh;
    private long alarmLow;
    private String drillDownTable;
    private long gDashboardConfigWebPk;
    private Clob query;
    private String rStatus;
    private String whoModified;
    private Date dateModified;
    private String scheduleType;
    private String scheduleInterval;
    private String scheduleIntervalTime;
    private Date lastRunTime;
    private Date nextStartTime;
    private String aggregateFunction;
    private String aggregateColumn;
    private BigDecimal trendLow;
    private BigDecimal trendHigh;
    private long pointsToPlot;
    private long pointsToSave;
    private String isDefined;
    private String executeBusinessUnit;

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

    public long getAlertHigh() {
        return alertHigh;
    }

    public void setAlertHigh(long alertHigh) {
        this.alertHigh = alertHigh;
    }

    public long getAlertLow() {
        return alertLow;
    }

    public void setAlertLow(long alertLow) {
        this.alertLow = alertLow;
    }

    public long getAlarmHigh() {
        return alarmHigh;
    }

    public void setAlarmHigh(long alarmHigh) {
        this.alarmHigh = alarmHigh;
    }

    public long getAlarmLow() {
        return alarmLow;
    }

    public void setAlarmLow(long alarmLow) {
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
}
