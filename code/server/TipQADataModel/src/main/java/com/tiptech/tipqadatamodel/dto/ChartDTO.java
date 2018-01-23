/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.io.Serializable;
import java.sql.Clob;
import java.sql.Timestamp;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

/**
 *
 * @author prashant
 */
public class ChartDTO extends BaseDTO implements Serializable {
    private String chartName;
    Map<Date, Long> data;
    private Long chartId;
    private Clob chart;
    private Long queryId;
    private String rStatus;
    private String whoModified;
    private Timestamp dateModified;
    private String internalDashboard;
    private String supplierDashboard;

	public Long getChartId() {
		return chartId;
	}

	public void setChartId(Long chartId) {
		this.chartId = chartId;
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

	public ChartDTO() {
		this.data=new HashMap<>();
	}

	public String getChartName() {
        return chartName;
    }

    public void setChartName(String chartName) {
        this.chartName = chartName;
    }

    
    public Map<Date, Long> getData() {
		return new HashMap<>();
	}

	public void setData(Map<Date, Long> data) {
		this.data = data;
	}

}
