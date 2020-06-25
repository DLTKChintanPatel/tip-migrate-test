// LINT_TAG 4DC9EEABB0D2EBC6C5648AAB8ED96BB0D47BBD3FCE4E6182CE403DF36C6EEAB7
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class DashboardTrendDataDTO {
    private Long displayOrder;
    private String description;
    private Long alertHigh;
    private Long alertLow;
    private Long alarmHigh;
    private Long alarmLow;
    private BigDecimal slope;
    private Long trendHigh;
    private Long trendLow;
    private String drillDownTable;
    private String loginid;
    private Long itemId;
    private Long value;
    private long gDashboardValueWebPk;
    private long gDashboardUserWebPk;
    private String isDefined;

    public DashboardTrendDataDTO(){}

    public DashboardTrendDataDTO ( Object[] element ) {
        int index = 0;
        this.gDashboardUserWebPk = ( element[index] != null ) ? ( (BigDecimal) element[index] ).longValue() : 0;
        index++;
        this.itemId = ( element[index] != null ) ? ( (BigDecimal) element[index] ).longValue() : null;
        index++;
        this.loginid = (String) element[index++];
        this.displayOrder = ( element[index] != null ) ? ( (BigDecimal) element[index] ).longValue() : null;
        index++;
        this.description = (String) element[index++];
        this.alertHigh = ( element[index] != null ) ? ( (BigDecimal) element[index] ).longValue() : null;
        index++;
        this.alertLow = ( element[index] != null ) ? ( (BigDecimal) element[index] ).longValue() : null;
        index++;
        this.alarmHigh = ( element[index] != null ) ? ( (BigDecimal) element[index] ).longValue() : null;
        index++;
        this.alarmLow = ( element[index] != null ) ? ( (BigDecimal) element[index] ).longValue() : null;
        index++;
        this.trendHigh = ( element[index] != null ) ? ( (BigDecimal) element[index] ).longValue() : null;
        index++;
        this.trendLow = ( element[index] != null ) ? ( (BigDecimal) element[index] ).longValue() : null;
        index++;
        this.drillDownTable = (String) element[index++];
        this.isDefined = (String) element[index++];
        this.slope = ( element[index] != null ) ? ( (BigDecimal) element[index] ) : null;
        index++;
        this.value = ( element[index] != null ) ? ( (BigDecimal) element[index] ).longValue() : null;
        index++;
        this.gDashboardValueWebPk = ( element[index] != null ) ? ( (BigDecimal) element[index] ).longValue() : 0;
        index++;
    }

    public Long getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(Long displayOrder) {
        this.displayOrder = displayOrder;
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

    public BigDecimal getSlope() {
        return slope;
    }

    public void setSlope(BigDecimal slope) {
        this.slope = slope;
    }

    public Long getTrendHigh() {
        return trendHigh;
    }

    public void setTrendHigh(Long trendHigh) {
        this.trendHigh = trendHigh;
    }

    public Long getTrendLow() {
        return trendLow;
    }

    public void setTrendLow(Long trendLow) {
        this.trendLow = trendLow;
    }

    public String getDrillDownTable() {
        return drillDownTable;
    }

    public void setDrillDownTable(String drillDownTable) {
        this.drillDownTable = drillDownTable;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public Long getItemId() {
        return itemId;
    }

    public void setItemId(Long itemId) {
        this.itemId = itemId;
    }

    public Long getValue() {
        return value;
    }

    public void setValue(Long value) {
        this.value = value;
    }

    public long getgDashboardValueWebPk() {
        return gDashboardValueWebPk;
    }

    public void setgDashboardValueWebPk(long gDashboardValueWebPk) {
        this.gDashboardValueWebPk = gDashboardValueWebPk;
    }

    public long getgDashboardUserWebPk() {
        return gDashboardUserWebPk;
    }

    public void setgDashboardUserWebPk(long gDashboardUserWebPk) {
        this.gDashboardUserWebPk = gDashboardUserWebPk;
    }

    public String getIsDefined() {
        return isDefined;
    }

    public void setIsDefined(String isDefined) {
        this.isDefined = isDefined;
    }
}
