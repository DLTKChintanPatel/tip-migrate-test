// LINT_TAG DB93C9B0A398DEE8D8347D7A1344083559F0B5C99AD1F4A1EE7E6F8EA082D04C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.SnSpecInstructionsDTO;

import java.util.List;

public class WorkOrderInstDetailReportDTO {
    private String workOrder;
    private String stepOrderDesc;
    private String operationCode;
    private String operationStatus;
    private String whoModified;
    private String operationDesc;
    private long stepOrder;
    private long stepOrderSub;
    private String RStatus;
    private Long changeEventNum;
    private List<SnSpecInstructionsDTO> instList;

    public WorkOrderInstDetailReportDTO() {
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getStepOrderDesc() {
        return stepOrderDesc;
    }

    public void setStepOrderDesc(String stepOrderDesc) {
        this.stepOrderDesc = stepOrderDesc;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getOperationDesc() {
        return operationDesc;
    }

    public void setOperationDesc(String operationDesc) {
        this.operationDesc = operationDesc;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public Long getChangeEventNum() {
        return changeEventNum;
    }

    public void setChangeEventNum(Long changeEventNum) {
        this.changeEventNum = changeEventNum;
    }

    public List<SnSpecInstructionsDTO> getInstList() {
        return instList;
    }

    public void setInstList(List<SnSpecInstructionsDTO> instList) {
        this.instList = instList;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
}
