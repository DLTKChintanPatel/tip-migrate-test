/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.sql.Clob;
import java.util.Date;

/**
 *
 * @author prashant
 */
public class GDashboardConfigWeb implements Serializable {
    
    String itemId;
    String description;
    int alertHigh;
    int alertLow;
    int alarmHigh;
    int alarmLow;
    String drillDownTable;
    int gDashboardConfigWebPkNumber;
    Clob query;
    String rStatus;
    String whoModified;
    Date dateModified;
    String scheduleType;
    String scheduleInterval;
    Date scheduleIntervalTime;
    Date lastRunTime;
    Date nextStartTime; 

    public String getItemId() {
        return itemId;
    }

    public void setItemId(String itemId) {
        this.itemId = itemId;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public int getAlertHigh() {
        return alertHigh;
    }

    public void setAlertHigh(int alertHigh) {
        this.alertHigh = alertHigh;
    }

    public int getAlertLow() {
        return alertLow;
    }

    public void setAlertLow(int alertLow) {
        this.alertLow = alertLow;
    }

    public int getAlarmHigh() {
        return alarmHigh;
    }

    public void setAlarmHigh(int alarmHigh) {
        this.alarmHigh = alarmHigh;
    }

    public int getAlarmLow() {
        return alarmLow;
    }

    public void setAlarmLow(int alarmLow) {
        this.alarmLow = alarmLow;
    }

    public String getDrillDownTable() {
        return drillDownTable;
    }

    public void setDrillDownTable(String drillDownTable) {
        this.drillDownTable = drillDownTable;
    }

    public int getgDashboardConfigWebPkNumber() {
        return gDashboardConfigWebPkNumber;
    }

    public void setgDashboardConfigWebPkNumber(int gDashboardConfigWebPkNumber) {
        this.gDashboardConfigWebPkNumber = gDashboardConfigWebPkNumber;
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

    public Date getScheduleIntervalTime() {
        return scheduleIntervalTime;
    }

    public void setScheduleIntervalTime(Date scheduleIntervalTime) {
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
    
    
    
}
