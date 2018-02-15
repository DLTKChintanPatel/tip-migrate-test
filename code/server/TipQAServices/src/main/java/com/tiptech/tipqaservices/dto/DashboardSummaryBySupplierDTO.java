/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import java.util.List;


public class DashboardSummaryBySupplierDTO {
    private String supplier;
    private String businessUnit;
    private String siteCode;
    private long chartId;
    private List<DashBoardSummaryDTO> qualDelSummary;

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public List<DashBoardSummaryDTO> getQualDelSummary() {
        return qualDelSummary;
    }

    public void setQualDelSummary(List<DashBoardSummaryDTO> qualDelSummary) {
        this.qualDelSummary = qualDelSummary;
    }

    public long getChartId() {
        return chartId;
    }

    public void setChartId(long chartId) {
        this.chartId = chartId;
    }
    
    
}
