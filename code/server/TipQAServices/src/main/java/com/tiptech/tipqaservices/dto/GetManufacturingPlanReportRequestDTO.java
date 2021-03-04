// LINT_TAG BF1ED46EB5A4F2BA8D036FFEF86295873DDCC7E36CF5F45CF68FD146B09D7D37
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.OperationStepForFilter;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;


public class GetManufacturingPlanReportRequestDTO extends BaseRequestDTO{

    private long planNumber;
    private long planRevision;
    private boolean isWasReport;
    private boolean printSpecificInsDetail;
    private boolean printOpCodeDetail;
    private boolean printRoutingDetail;
    private boolean printSumRoutingList;
    private boolean printPlanApprovals;
    private String selectedRouteOpStepsString;
    private List<OperationStepForFilter> selectedRouteOpSteps;

    public void setPlanNumber(long planNumber) {
        this.planNumber = planNumber;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
    }

    public long getPlanNumber() {
        return planNumber;
    }

    public long getPlanRevision() {
        return planRevision;
    }

    public boolean getIsWasReport() {
        return isWasReport;
    }

    public void setIsWasReport(boolean isWasReport) {
        this.isWasReport = isWasReport;
    }

    public boolean getPrintSpecificInsDetail() {
        return printSpecificInsDetail;
    }

    public void setPrintSpecificInsDetail(boolean printSpecificInsDetail) {
        this.printSpecificInsDetail = printSpecificInsDetail;
    }

    public boolean getPrintOpCodeDetail() {
        return printOpCodeDetail;
    }

    public void setPrintOpCodeDetail(boolean printOpCodeDetail) {
        this.printOpCodeDetail = printOpCodeDetail;
    }

    public boolean getPrintRoutingDetail() {
        return printRoutingDetail;
    }

    public void setPrintRoutingDetail(boolean printRoutingDetail) {
        this.printRoutingDetail = printRoutingDetail;
    }

    public boolean getPrintSumRoutingList() {
        return printSumRoutingList;
    }

    public void setPrintSumRoutingList(boolean printSumRoutingList) {
        this.printSumRoutingList = printSumRoutingList;
    }

    public boolean getPrintPlanApprovals() {
        return printPlanApprovals;
    }

    public void setPrintPlanApprovals(boolean printPlanApprovals) {
        this.printPlanApprovals = printPlanApprovals;
    }

    public String getSelectedRouteOpStepsString() {
        return selectedRouteOpStepsString;
    }

    public void setSelectedRouteOpStepsString(String selectedRouteOpStepsString) {
        this.selectedRouteOpStepsString = selectedRouteOpStepsString;
    }

    public List<OperationStepForFilter> getSelectedRouteOpSteps() {
        return selectedRouteOpSteps;
    }

    public void setSelectedRouteOpSteps(List<OperationStepForFilter> selectedRouteOpSteps) {
        this.selectedRouteOpSteps = selectedRouteOpSteps;
    }
}


