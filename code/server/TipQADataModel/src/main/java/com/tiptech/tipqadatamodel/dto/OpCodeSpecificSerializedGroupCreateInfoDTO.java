// LINT_TAG 71B86510A60040E0F754F8FB8EB2271D2C59C921DCBBFCA95A16B3C00C0AC6E0
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;

import java.util.List;

public class OpCodeSpecificSerializedGroupCreateInfoDTO {
    private GWorkOrderOperationSteps workOrderOperationStep;
    private long minStepSn;
    private List<GSerialAssign> gSerialAssignList;
    private boolean serializedWorkOrder;
    private List<String> gSerialUnassigned;
    private List<String> gSerialSelectedList;
    private List<SfeBatchRecordsDTO> batchRecods;
    private GWorkOrders workOrder;
    private List<WorkOrderOperationsResponseDTO> allStepsInWo;

    public GWorkOrderOperationSteps getWorkOrderOperationStep() {
        return workOrderOperationStep;
    }

    public void setWorkOrderOperationStep(GWorkOrderOperationSteps workOrderOperationStep) {
        this.workOrderOperationStep = workOrderOperationStep;
    }

    public List<GSerialAssign> getgSerialAssignList() {
        return gSerialAssignList;
    }

    public void setgSerialAssignList(List<GSerialAssign> gSerialAssignList) {
        this.gSerialAssignList = gSerialAssignList;
    }

    public boolean isSerializedWorkOrder() {
        return serializedWorkOrder;
    }

    public void setSerializedWorkOrder(boolean serializedWorkOrder) {
        this.serializedWorkOrder = serializedWorkOrder;
    }

    public List<String> getgSerialUnassigned() {
        return gSerialUnassigned;
    }

    public void setgSerialUnassigned(List<String> gSerialUnassigned) {
        this.gSerialUnassigned = gSerialUnassigned;
    }

    public List<String> getgSerialSelectedList() {
        return gSerialSelectedList;
    }

    public void setgSerialSelectedList(List<String> gSerialSelectedList) {
        this.gSerialSelectedList = gSerialSelectedList;
    }

    public List<SfeBatchRecordsDTO> getBatchRecods() {
        return batchRecods;
    }

    public void setBatchRecods(List<SfeBatchRecordsDTO> batchRecods) {
        this.batchRecods = batchRecods;
    }

    public GWorkOrders getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(GWorkOrders workOrder) {
        this.workOrder = workOrder;
    }

    public List<WorkOrderOperationsResponseDTO> getAllStepsInWo() {
        return allStepsInWo;
    }

    public void setAllStepsInWo(List<WorkOrderOperationsResponseDTO> allStepsInWo) {
        this.allStepsInWo = allStepsInWo;
    }

    public long getMinStepSn() {
        return minStepSn;
    }

    public void setMinStepSn(long minStepSn) {
        this.minStepSn = minStepSn;
    }


}
