/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GDashboardConfigWeb;
import java.io.Serializable;
import java.util.List;

/**
 *
 * @author prashant
 */
public class DashboardResponseDTO extends BaseDTO implements Serializable {
    private String query;
    private int itemId;
    private int gDashboardConfigWebPk;
    private String description;

    private Long chartId;
    private String chartName;
    private Long queryId;
    private String chart;
    private String rStatus;
    private Long gDashboardChartPK;
    
    public String getQuery() {
        return query;
    }

    public void setQuery(String query) {
        this.query = query;
    }

    public int getItemId() {
        return itemId;
    }

    public void setItemId(int itemId) {
        this.itemId = itemId;
    }

    public int getgDashboardConfigWebPk() {
        return gDashboardConfigWebPk;
    }

    public void setgDashboardConfigWebPk(int gDashboardConfigWebPk) {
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

    public String getChart() {
        return chart;
    }

    public void setChart(String chart) {
        this.chart = chart;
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
    
    
    
    
}
