/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SqlQuery;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.io.Serializable;
import java.util.Date;
import java.util.List;
import java.util.Map;

/**
 *
 * @author prashant
 */
public class DashboardQueryDTO extends BaseDTO implements Serializable {
    
    private boolean active;
    private String displayType;
    private String sqlQuery;
    private String frequency;
    
    private Date lastRunTime;
    private Date nextStartTime;
    private int threshold;    
    private int highAlert;
    private int lowAlert;
    private boolean emailOnHighAlert;
    private boolean emailOnLowAlert;
    private int highAlarm;
    private int lowAlarm;
    private String businessUnit;
    private String lastModifiedBy;
    private Date lastModifiedDate;

    Long chartId;
    String chartName;
    Long queryId;
    Long itemId;
    private boolean addChartToInternalDashboard;
    private boolean removeChartFromInternalDashboard;
    private boolean addChartToSupplierDashboard;
    private boolean removeChartFromSupplierDashboard;
    
    private long gDashboardConfigWebPk;
    private String userType;
    private String queryType;
    String rStatus;
    private Long gDashboardChartPK;
    
    String scheduleType;
    String scheduleInterval;
    int scheduleIntervalTime;
    List<Integer> columnList;
    String description;
    List<Map<String, Object>> conditions;    
        
    public Long getgDashboardChartPK() {
		return gDashboardChartPK;
	}

	public void setgDashboardChartPK(Long gDashboardChartPK) {
		this.gDashboardChartPK = gDashboardChartPK;
	}

	public String getrStatus() {
		return rStatus;
	}

	public void setrStatus(String rStatus) {
		this.rStatus = rStatus;
	}

	public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }

    public String getDisplayType() {
        return displayType;
    }

    public void setDisplayType(String displayType) {
        this.displayType = displayType;
    }

    public String getSqlQuery() {
        return sqlQuery;
    }

    public void setSqlQuery(String sqlQuery) {
        this.sqlQuery = sqlQuery;
    }

    public String getFrequency() {
        return frequency;
    }

    public void setFrequency(String frequency) {
        this.frequency = frequency;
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

    public int getThreshold() {
        return threshold;
    }

    public void setThreshold(int threshold) {
        this.threshold = threshold;
    }

    public int getHighAlert() {
        return highAlert;
    }

    public void setHighAlert(int highAlert) {
        this.highAlert = highAlert;
    }

    public int getLowAlert() {
        return lowAlert;
    }

    public void setLowAlert(int lowAlert) {
        this.lowAlert = lowAlert;
    }

    public boolean isEmailOnHighAlert() {
        return emailOnHighAlert;
    }

    public void setEmailOnHighAlert(boolean emailOnHighAlert) {
        this.emailOnHighAlert = emailOnHighAlert;
    }

    public boolean isEmailOnLowAlert() {
        return emailOnLowAlert;
    }

    public void setEmailOnLowAlert(boolean emailOnLowAlert) {
        this.emailOnLowAlert = emailOnLowAlert;
    }

    public int getHighAlarm() {
        return highAlarm;
    }

    public void setHighAlarm(int highAlarm) {
        this.highAlarm = highAlarm;
    }

    public int getLowAlarm() {
        return lowAlarm;
    }

    public void setLowAlarm(int lowAlarm) {
        this.lowAlarm = lowAlarm;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLastModifiedBy() {
        return lastModifiedBy;
    }

    public void setLastModifiedBy(String lastModifiedBy) {
        this.lastModifiedBy = lastModifiedBy;
    }

    public Date getLastModifiedDate() {
        return lastModifiedDate;
    }

    public void setLastModifiedDate(Date lastModifiedDate) {
        this.lastModifiedDate = lastModifiedDate;
    }

    public boolean isAddChartToInternalDashboard() {
        return addChartToInternalDashboard;
    }

    public void setAddChartToInternalDashboard(boolean addChartToInternalDashboard) {
        this.addChartToInternalDashboard = addChartToInternalDashboard;
    }

    public boolean isRemoveChartFromInternalDashboard() {
        return removeChartFromInternalDashboard;
    }

    public void setRemoveChartFromInternalDashboard(boolean removeChartFromInternalDashboard) {
        this.removeChartFromInternalDashboard = removeChartFromInternalDashboard;
    }

    public boolean isAddChartToSupplierDashboard() {
        return addChartToSupplierDashboard;
    }

    public void setAddChartToSupplierDashboard(boolean addChartToSupplierDashboard) {
        this.addChartToSupplierDashboard = addChartToSupplierDashboard;
    }

    public boolean isRemoveChartFromSupplierDashboard() {
        return removeChartFromSupplierDashboard;
    }

    public void setRemoveChartFromSupplierDashboard(boolean removeChartFromSupplierDashboard) {
        this.removeChartFromSupplierDashboard = removeChartFromSupplierDashboard;
    }

    public String getChartName() {
        return chartName;
    }

    public void setChartName(String chartName) {
        this.chartName = chartName;
    }

    public Long getQueryId() {
        return queryId;
    }

    public void setQueryId(Long queryId) {
        this.queryId = queryId;
    }

    public Long getChartId() {
        return chartId;
    }

    public void setChartId(Long chartId) {
        this.chartId = chartId;
    }

    public String getUserType() {
        return userType;
    }

    public void setUserType(String userType) {
        this.userType = userType;
    }

    public String getQueryType() {
        return queryType;
    }

    public void setQueryType(String queryType) {
        this.queryType = queryType;
    }
    public long getgDashboardConfigWebPk() {
		return gDashboardConfigWebPk;
	}

    public void setgDashboardConfigWebPk(long gDashboardConfigWebPk) {
        this.gDashboardConfigWebPk = gDashboardConfigWebPk;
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

    public int getScheduleIntervalTime() {
        return scheduleIntervalTime;
    }

    public void setScheduleIntervalTime(int scheduleIntervalTime) {
        this.scheduleIntervalTime = scheduleIntervalTime;
    }

    public List<Integer> getColumnList() {
        return columnList;
    }

    public void setColumnList(List<Integer> columnList) {
        this.columnList = columnList;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public List<Map<String, Object>> getConditions() {
        return conditions;
    }

    public void setConditions(List<Map<String, Object>> conditions) {
        this.conditions = conditions;
    }

    public Long getItemId() {
        return itemId;
    }

    public void setItemId(Long itemId) {
        this.itemId = itemId;
    }
    
    
    @Override
    public String toString() {
        return "DashboardQueryDTO{" + "active=" + active + ", displayType=" + displayType + ", sqlQuery=" + sqlQuery + ", frequency=" + frequency + ", lastRunTime=" + lastRunTime + ", nextStartTime=" + nextStartTime + ", threshold=" + threshold + ", highAlert=" + highAlert + ", lowAlert=" + lowAlert + ", emailOnHighAlert=" + emailOnHighAlert + ", emailOnLowAlert=" + emailOnLowAlert + ", highAlarm=" + highAlarm + ", lowAlarm=" + lowAlarm + ", businessUnit=" + businessUnit + ", lastModifiedBy=" + lastModifiedBy + ", lastModifiedDate=" + lastModifiedDate + ", chartId=" + chartId + ", chartName=" + chartName + ", queryId=" + queryId + ", addChartToInternalDashboard=" + addChartToInternalDashboard + ", removeChartFromInternalDashboard=" + removeChartFromInternalDashboard + ", addChartToSupplierDashboard=" + addChartToSupplierDashboard + ", removeChartFromSupplierDashboard=" + removeChartFromSupplierDashboard + ", userType=" + userType + '}';
    }

}
