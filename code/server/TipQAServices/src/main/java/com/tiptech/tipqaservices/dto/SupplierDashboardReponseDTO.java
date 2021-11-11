// LINT_TAG 172EF758F7DCCF08D36ACC99867AF71F4ACFC2CAEEE5013AEF956769D710ACE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class SupplierDashboardReponseDTO extends BaseDTO{
    
    private List<DashboardSummaryBySupplierDTO> ratingSummary;
    private long deliveryPerformanceChartMonths;
    private long qualityPerformanceChartMonths;

    public List<DashboardSummaryBySupplierDTO> getRatingSummary() {
        return ratingSummary;
    }

    public void setRatingSummary(List<DashboardSummaryBySupplierDTO> ratingSummary) {
        this.ratingSummary = ratingSummary;
    }

    public long getDeliveryPerformanceChartMonths() {
        return deliveryPerformanceChartMonths;
    }

    public void setDeliveryPerformanceChartMonths(long deliveryPerformanceChartMonths) {
        this.deliveryPerformanceChartMonths = deliveryPerformanceChartMonths;
    }

    public long getQualityPerformanceChartMonths() {
        return qualityPerformanceChartMonths;
    }

    public void setQualityPerformanceChartMonths(long qualityPerformanceChartMonths) {
        this.qualityPerformanceChartMonths = qualityPerformanceChartMonths;
    }
}
