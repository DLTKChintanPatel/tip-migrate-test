// LINT_TAG 52AFE6E88D84A3FC0ED0ABCED91873C5F5779E64CDCEDAC9E2FCA0FE2E7869A0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.sql.Clob;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author prashant
 */
@Entity
@Table(name = "G_DASHBOARD_CHART")
public class GDashboardChart extends DomainBase{

    public GDashboardChart() { }
    
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_DASHBOARD_CHART_PK")
    private Long gDashboardChartPK;
    @Column(name = "CHART_ID")
    private Long chartId;
    @Column(name = "CHART_NAME", length = 50)
    private String chartName;
    @Lob
    @Column(name = "CHART")
    private Clob chart;
    @Column(name = "QUERY_ID")
    private Long queryId;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String rStatus;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED")
    private Date dateModified;
    @Column(name = "INTERNAL_DASHBOARD", length = 1)
    private String internalDashboard;
    @Column(name = "SUPPLIER_DASHBOARD", length = 1)
    private String supplierDashboard;
    @Column(name = "POINTS_TO_PLOT")
    private Long pointsToPlot;
    @Column(name = "X_LABEL", length = 80)
    private String xLabel;
    @Column(name = "Y_LABEL", length = 80)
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