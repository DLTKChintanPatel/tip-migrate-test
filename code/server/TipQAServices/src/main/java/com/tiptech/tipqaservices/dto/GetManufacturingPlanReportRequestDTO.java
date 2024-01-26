// LINT_TAG E49541F3B1D246BDD102D02D2D76C54FF0D6A44409153952DD91C05A02EAA185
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
    private boolean includeAttachments;
    private boolean includeGraphicImage;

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

    public boolean isIncludeAttachments() {
        return includeAttachments;
    }

    public void setIncludeAttachments(boolean includeAttachments) {
        this.includeAttachments = includeAttachments;
    }

    public boolean isIncludeGraphicImage() {
        return includeGraphicImage;
    }

    public void setIncludeGraphicImage(boolean includeGraphicImage) {
        this.includeGraphicImage = includeGraphicImage;
    }
}


