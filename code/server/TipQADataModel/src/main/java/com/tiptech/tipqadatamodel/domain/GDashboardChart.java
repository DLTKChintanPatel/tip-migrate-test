/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.sql.Clob;
import java.sql.Timestamp;

/**
 *
 * @author prashant
 */
public class GDashboardChart implements Serializable{

    public GDashboardChart() { }
    
    private Long gDashboardChartPK;
    private Long chartId;
    private String chartName;
    private Clob chart;
    private Long queryId;
    private String rStatus;
    private String whoModified;
    private Timestamp dateModified;
    private boolean internatDashboard;
    private boolean supplierDashboard;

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

    public Clob getChart() {
        return chart;
    }

    public void setChart(Clob chart) {
        this.chart = chart;
    }

    public Long getQueryId() {
        return queryId;
    }

    public void setQueryId(Long queryId) {
        this.queryId = queryId;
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

    public Timestamp getDateModified() {
        return dateModified;
    }

    public void setDateModified(Timestamp dateModified) {
        this.dateModified = dateModified;
    }

    public boolean isInternatDashboard() {
        return internatDashboard;
    }

    public void setInternatDashboard(boolean internatDashboard) {
        this.internatDashboard = internatDashboard;
    }

    public boolean isSupplierDashboard() {
        return supplierDashboard;
    }

    public void setSupplierDashboard(boolean supplierDashboard) {
        this.supplierDashboard = supplierDashboard;
    }

    public Long getgDashboardChartPK() {
        return gDashboardChartPK;
    }

    public void setgDashboardChartPK(Long gDashboardChartPK) {
        this.gDashboardChartPK = gDashboardChartPK;
    }

    
    @Override
    public String toString() {
        return "GDashboardChart{" + "chartId=" + chartId + ", chartName=" + chartName + ", chart=" + chart + ", queryId=" + queryId + ", rStatus=" + rStatus + ", whoModified=" + whoModified + ", dateModified=" + dateModified + ", internatDashboard=" + internatDashboard + ", supplierDashboard=" + supplierDashboard + '}';
    }
    
}
