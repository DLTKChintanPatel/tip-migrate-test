// LINT_TAG 76A8ADA521198969CD32992CF4348CCC165FE9FAB4F3F04B9674C06362CB7ED9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.OperationStepForFilter;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;


public class GetSpecificInstructiosForPlanRequestDTO extends BaseRequestDTO{
    private long planNumber;
    private long planRevision;
    private boolean isWasReport;
    private boolean printSpecificInsDetail;
    private boolean printOpCodeDetail;
    private boolean printRoutingDetail;
    private boolean printSumRoutingList;
    private boolean printPlanApprovals;
    private String selectedWorkOrderStepsString;
    private List<OperationStepForFilter> selectedWorkOrderSteps;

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

    public List<OperationStepForFilter> getSelectedWorkOrderSteps() {
        return selectedWorkOrderSteps;
    }

    public void setSelectedWorkOrderSteps(List<OperationStepForFilter> selectedWorkOrderSteps) {
        this.selectedWorkOrderSteps = selectedWorkOrderSteps;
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

    public String getSelectedWorkOrderStepsString() {
        return selectedWorkOrderStepsString;
    }

    public void setSelectedWorkOrderStepsString(String selectedWorkOrderStepsString) {
        this.selectedWorkOrderStepsString = selectedWorkOrderStepsString;
    }
}
