// LINT_TAG 67A54435B1899C2BCF9B4F62CD90E21F8848974F16A79EA5858A439981EF57A8
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class MassUpdateWorkInstructionWorkOrderRequestDTO extends BaseRequestDTO {

    private List<GWorkOrders> workOrderList;
    private SnSpecInstructions specificInstruction;
    private String changeEventParentWorkOrder;

    public MassUpdateWorkInstructionWorkOrderRequestDTO() {
    }

    public List<GWorkOrders> getWorkOrderList() {
        return workOrderList;
    }

    public void setWorkOrderList(List<GWorkOrders> workOrderList) {
        this.workOrderList = workOrderList;
    }

    public SnSpecInstructions getSpecificInstruction() {
        return specificInstruction;
    }

    public void setSpecificInstruction(SnSpecInstructions specificInstruction) {
        this.specificInstruction = specificInstruction;
    }

    public String getChangeEventParentWorkOrder() {
        return changeEventParentWorkOrder;
    }

    public void setChangeEventParentWorkOrder(String changeEventParentWorkOrder) {
        this.changeEventParentWorkOrder = changeEventParentWorkOrder;
    }
}
