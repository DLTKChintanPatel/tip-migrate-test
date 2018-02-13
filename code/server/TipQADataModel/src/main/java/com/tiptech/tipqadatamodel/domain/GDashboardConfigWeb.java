/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.sql.Clob;
import java.util.Date;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.SequenceGenerator;

/**
 *
 * @author prashant
 */
public class GDashboardConfigWeb implements Serializable {

    long itemId;
    String description;
    long alertHigh;
    long alertLow;
    long alarmHigh;
    long alarmLow;
    String drillDownTable;
    long gDashboardConfigWebPk;
    Clob query;
    String rStatus;
    String whoModified;
    Date dateModified;
    String scheduleType;
    String scheduleInterval;
    String scheduleIntervalTime;
    Date lastRunTime;
    Date nextStartTime;
    String aggregateFunction;
    String aggregateColumn;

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

}
