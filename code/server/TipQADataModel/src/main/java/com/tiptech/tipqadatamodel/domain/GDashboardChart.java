// LINT_TAG C277F6BB02CD61CCB9D86AE68388797CB193889C7924760023D54CF164B8B9E9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;


import java.sql.Clob;
import java.util.Date;

/**
 *
 * @author prashant
 */
public class GDashboardChart extends DomainBase{

    public GDashboardChart() { }
    
    private Long gDashboardChartPK;
    private Long chartId;
    private String chartName;
    private Clob chart;
    private Long queryId;
    private String rStatus;
    private String whoModified;
    private Date dateModified;
    private String internalDashboard;
    private String supplierDashboard;
    private Long pointsToPlot;
    private String xLabel;
    private String yLabel;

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

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String isInternalDashboard() {
        return internalDashboard;
    }

    public void setInternalDashboard(String internalDashboard) {
        this.internalDashboard = internalDashboard;
    }

    public String isSupplierDashboard() {
        return supplierDashboard;
    }

    public void setSupplierDashboard(String supplierDashboard) {
        this.supplierDashboard = supplierDashboard;
    }

    public Long getgDashboardChartPK() {
        return gDashboardChartPK;
    }

    public void setgDashboardChartPK(Long gDashboardChartPK) {
        this.gDashboardChartPK = gDashboardChartPK;
    }

    public Long getPointsToPlot() {
        return pointsToPlot;
    }

    public void setPointsToPlot(Long pointsToPlot) {
        this.pointsToPlot = pointsToPlot;
    }

    public String getxLabel() {
        return xLabel;
    }

    public void setxLabel(String xLabel) {
        this.xLabel = xLabel;
    }

    public String getyLabel() {
        return yLabel;
    }

    public void setyLabel(String yLabel) {
        this.yLabel = yLabel;
    }

    @Override
    public String toString() {
        return "GDashboardChart{" + "chartId=" + chartId + ", chartName=" + chartName + ", chart=" + chart + ", queryId=" + queryId + ", rStatus=" + rStatus + ", whoModified=" + whoModified + ", dateModified=" + dateModified + ", internalDashboard=" + internalDashboard + ", supplierDashboard=" + supplierDashboard + '}';
    }
    
}
