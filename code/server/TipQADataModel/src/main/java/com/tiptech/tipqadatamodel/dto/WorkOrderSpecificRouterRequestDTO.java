// LINT_TAG F44859E2D466C177DE9A0F2831B10E2182866506BBBF0F7CA2CE6DDE2011F7B7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author samiulislam
 */
public class WorkOrderSpecificRouterRequestDTO {
    private String businessUnit;
    private String workOrder;
    private boolean showSqlQuery;
    private boolean isReportTypePDF;
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public boolean isShowSqlQuery() {
        return showSqlQuery;
    }

    public void setShowSqlQuery(boolean showSqlQuery) {
        this.showSqlQuery = showSqlQuery;
    }

    public boolean isIsReportTypePDF() {
        return isReportTypePDF;
    }

    public void setIsReportTypePDF(boolean isReportTypePDF) {
        this.isReportTypePDF = isReportTypePDF;
    }

}
