// LINT_TAG E4D1FEF40673C81DD7B824A7CDF8CD7B37CECB040F63A8153E71F348DDD8D2F4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.GDashboardConfigWebQuery;
import com.tiptech.tipqadatamodel.util.QueryCriteria;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;

import java.io.IOException;
import java.io.Serializable;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import java.util.Map;

/**
 *
 * @author prashant
 */
public class DashboardResponseDTO extends BaseDTO implements Serializable {
    private String query;
    private long itemId;
    private long gDashboardConfigWebPk;
    private String description;
    private String lastModified;
    private String scheduleType;
    private String scheduleInterval;
    private String scheduleIntervalTime;
    private Long chartId;
    private String chartName;
    private Long queryId;
    private int xAxisField;
    private int yAxisField;
    private String xAxisLabel;
    private String yAxisLabel;
    private String chartType;
    private String queryName;
    private String rStatus;
    private Long gDashboardChartPK;
    private String executeBusinessUnit;

    private List<DashboardFieldDTO> fields;
    private Map<String, List<FieldOperatorDTO>> fieldOperators;
    private List<QueryTypeDTO> queryTypes;
    private List<Long> columnList;
    private List<QueryCriteria> conditions;

    private String queryType;
    private String whoModified;
    private Date dateModified;
    private String aggregateFunction;
    private String aggregateColumn;


    private BigDecimal trendLow;
    private BigDecimal trendHigh;
    private long pointsToPlot;
    private long pointsToSave;
    private Long alertHigh;
    private Long alertLow;
    private Long alarmHigh;
    private Long alarmLow;
    private String drillDownTable;
    private Long chartPointsToPlot;
    private String isDefined;
    private String freeFormQuery;
    private Long highAlertNotiTemplatePk;
    private Long lowAlertNotiTemplatePk;
    private String highAlertNotiTemplate;
    private String lowAlertNotiTemplate;
    private Long chartOrder;

    public DashboardResponseDTO() {
    }

    public DashboardResponseDTO(Object[] queryResult) throws IOException, SQLException {
        int index = 0;
        this.setItemId(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0);
        index++;
        this.setDescription((String) queryResult[index++]);
        this.setAlertHigh(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0);
        index++;
        this.setAlertLow(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0);
        index++;
        this.setAlarmHigh(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0);
        index++;
        this.setAlarmLow(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0);
        index++;
        this.setrStatus((String) queryResult[index++]);
        this.setDrillDownTable((String) queryResult[index++]);
        this.setgDashboardConfigWebPk(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0);
        index++;
        String queryString = null;
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            queryString = TipUtils.clobToStringWithNewLine(queryResult[index++]);
        } else {
            queryString = (String)queryResult[index++];
        }
        this.setWhoModified((String) queryResult[index++]);
        this.setDateModified((Date)  queryResult[index++]);
        this.setScheduleType((String) queryResult[index++]);
        this.setScheduleInterval((String) queryResult[index++]);
        this.setScheduleIntervalTime((String) queryResult[index++]);
        this.setTrendHigh( (BigDecimal) queryResult[index++] );
        this.setTrendLow( (BigDecimal) queryResult[index++] );
        this.setPointsToPlot(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0);
        index++;
        this.setPointsToSave(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0);
        index++;
        this.setIsDefined((String) queryResult[index++]);
        this.setExecuteBusinessUnit((String) queryResult[index++]);
        this.setHighAlertNotiTemplatePk(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0);
        index++;
        this.setLowAlertNotiTemplatePk(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0);
        index++;
        this.setHighAlertNotiTemplate((String) queryResult[index++]);
        this.setLowAlertNotiTemplate((String) queryResult[index++]);
        if (!StringHelper.isNullorEmpty(queryString)) {
            try {
//                    String queryString = queryClob.getSubString(1, (int) queryClob.length());
                if("T".equals(this.getIsDefined())) {
                    GDashboardConfigWebQuery queryObj = new ObjectMapper().readValue(queryString, GDashboardConfigWebQuery.class);
                    this.setQueryType(queryObj.getQueryType());
                    this.setExecuteBusinessUnit(queryObj.getExecuteBusinessUnit());
                    this.setColumnList(queryObj.getColumnList());
                    this.setConditions(queryObj.getConditions());
                    this.setAggregateColumn(queryObj.getAggregateColumn());
                    this.setAggregateFunction(queryObj.getAggregateFunction());
                }else{
                    this.setFreeFormQuery(queryString);
                }
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
    }

    public String getQuery() {
        return query;
    }

    public void setQuery(String query) {
        this.query = query;
    }

    public long getItemId() {
        return itemId;
    }

    public void setItemId(long itemId) {
        this.itemId = itemId;
    }

    public long getgDashboardConfigWebPk() {
        return gDashboardConfigWebPk;
    }

    public void setgDashboardConfigWebPk(long gDashboardConfigWebPk) {
        this.gDashboardConfigWebPk = gDashboardConfigWebPk;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Long getChartId() {
        return chartId;
    }

    public void setChartId(Long chartId) {
        this.chartId = chartId;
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

    public int getxAxisField() {
        return xAxisField;
    }

    public void setxAxisField(int xAxisField) {
        this.xAxisField = xAxisField;
    }

    public int getyAxisField() {
        return yAxisField;
    }

    public void setyAxisField(int yAxisField) {
        this.yAxisField = yAxisField;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public Long getgDashboardChartPK() {
        return gDashboardChartPK;
    }

    public void setgDashboardChartPK(Long gDashboardChartPK) {
        this.gDashboardChartPK = gDashboardChartPK;
    }

    public List<DashboardFieldDTO> getFields() {
        return fields;
    }

    public void setFields(List<DashboardFieldDTO> fields) {
        this.fields = fields;
    }

    public Map<String, List<FieldOperatorDTO>> getFieldOperators() {
        return fieldOperators;
    }

    public void setFieldOperators(Map<String, List<FieldOperatorDTO>> fieldOperators) {
        this.fieldOperators = fieldOperators;
    }

    public List<QueryTypeDTO> getQueryTypes() {
        return queryTypes;
    }

    public void setQueryTypes(List<QueryTypeDTO> queryTypes) {
        this.queryTypes = queryTypes;
    }

    public String getLastModified() {
        return lastModified;
    }

    public void setLastModified(String lastModified) {
        this.lastModified = lastModified;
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

    public String getQueryType() {
        return queryType;
    }

    public void setQueryType(String queryType) {
        this.queryType = queryType;
    }

    public List<Long> getColumnList() {
        return columnList;
    }

    public void setColumnList(List<Long> columnList) {
        this.columnList = columnList;
    }

    public List<QueryCriteria> getConditions() {
        return conditions;
    }

    public void setConditions(List<QueryCriteria> conditions) {
        this.conditions = conditions;
    }

    public String getChartType() {
        return chartType;
    }

    public void setChartType(String chartType) {
        this.chartType = chartType;
    }

    public String getQueryName() {
        return queryName;
    }

    public void setQueryName(String queryName) {
        this.queryName = queryName;
    }

    public String getxAxisLabel() {
        return xAxisLabel;
    }

    public void setxAxisLabel(String xAxisLabel) {
        this.xAxisLabel = xAxisLabel;
    }

    public String getyAxisLabel() {
        return yAxisLabel;
    }

    public void setyAxisLabel(String yAxisLabel) {
        this.yAxisLabel = yAxisLabel;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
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

    public String getExecuteBusinessUnit() {
        return executeBusinessUnit;
    }

    public void setExecuteBusinessUnit(String executeBusinessUnit) {
        this.executeBusinessUnit = executeBusinessUnit;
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

    public String getDrillDownTable() {
        return drillDownTable;
    }

    public void setDrillDownTable(String drillDownTable) {
        this.drillDownTable = drillDownTable;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public Long getChartPointsToPlot() {
        return chartPointsToPlot;
    }

    public void setChartPointsToPlot(Long chartPointsToPlot) {
        this.chartPointsToPlot = chartPointsToPlot;
    }

    public String getIsDefined() {
        return isDefined;
    }

    public void setIsDefined(String isDefined) {
        this.isDefined = isDefined;
    }

    public String getFreeFormQuery() {
        return freeFormQuery;
    }

    public void setFreeFormQuery(String freeFormQuery) {
        this.freeFormQuery = freeFormQuery;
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

    public String getHighAlertNotiTemplate() {
        return highAlertNotiTemplate;
    }

    public void setHighAlertNotiTemplate(String highAlertNotiTemplate) {
        this.highAlertNotiTemplate = highAlertNotiTemplate;
    }

    public String getLowAlertNotiTemplate() {
        return lowAlertNotiTemplate;
    }

    public void setLowAlertNotiTemplate(String lowAlertNotiTemplate) {
        this.lowAlertNotiTemplate = lowAlertNotiTemplate;
    }

    public Long getChartOrder() {
        return chartOrder;
    }

    public void setChartOrder(Long chartOrder) {
        this.chartOrder = chartOrder;
    }

}
