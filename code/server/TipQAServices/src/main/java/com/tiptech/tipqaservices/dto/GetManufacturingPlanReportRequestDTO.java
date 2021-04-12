// LINT_TAG E8919D377E64063CD0269A89D867B2D08ED7916072320FDFDC2315AE797C5F21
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
    private boolean printPlanHeader;
    private boolean printSumPlanApprovals;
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

    public List<OperationStepForFilter> getSelectedRouteOpSteps() {
        return selectedRouteOpSteps;
    }

    public void setSelectedRouteOpSteps(List<OperationStepForFilter> selectedRouteOpSteps) {
        this.selectedRouteOpSteps = selectedRouteOpSteps;
    }

    public boolean getPrintPlanHeader() {
        return printPlanHeader;
    }

    public void setPrintPlanHeader(boolean printPlanHeader) {
        this.printPlanHeader = printPlanHeader;
    }

    public boolean getPrintSumPlanApprovals() {
        return printSumPlanApprovals;
    }

    public void setPrintSumPlanApprovals(boolean printSumPlanApprovals) {
        this.printSumPlanApprovals = printSumPlanApprovals;
    }
}


