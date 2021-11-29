// LINT_TAG 466C954416FD1271645EE04616E25728BAEA6C7831132E46D668A1A6C93612EB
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
    private int endYearDeliveryChart;
    private int endMonthDeliveryChart;
    private int endYearQualityChart;
    private int endMonthQualityChart;
    private String showQualityChart;
    private String showDeliveryChart;

    public List<DashboardSummaryBySupplierDTO> getRatingSummary() {
        return ratingSummary;
    }

    public void setRatingSummary(List<DashboardSummaryBySupplierDTO> ratingSummary) {
        this.ratingSummary = ratingSummary;
    }

    public int getEndYearDeliveryChart() {
        return endYearDeliveryChart;
    }

    public void setEndYearDeliveryChart(int endYearDeliveryChart) {
        this.endYearDeliveryChart = endYearDeliveryChart;
    }

    public int getEndMonthDeliveryChart() {
        return endMonthDeliveryChart;
    }

    public void setEndMonthDeliveryChart(int endMonthDeliveryChart) {
        this.endMonthDeliveryChart = endMonthDeliveryChart;
    }

    public int getEndYearQualityChart() {
        return endYearQualityChart;
    }

    public void setEndYearQualityChart(int endYearQualityChart) {
        this.endYearQualityChart = endYearQualityChart;
    }

    public int getEndMonthQualityChart() {
        return endMonthQualityChart;
    }

    public void setEndMonthQualityChart(int endMonthQualityChart) {
        this.endMonthQualityChart = endMonthQualityChart;
    }

    public String getShowQualityChart() {
        return showQualityChart;
    }

    public void setShowQualityChart(String showQualityChart) {
        this.showQualityChart = showQualityChart;
    }

    public String getShowDeliveryChart() {
        return showDeliveryChart;
    }

    public void setShowDeliveryChart(String showDeliveryChart) {
        this.showDeliveryChart = showDeliveryChart;
    }
}
