// LINT_TAG E627C927485BE70CF309010F0DEA38893E4B0A95AA4684BD5C3140CAA1A929A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class MassUpdateWorkInstructionWorkOrderRequestDTO extends BaseRequestDTO {

    private List<GWorkOrders> workOrderList;
    private SnSpecInstructions specificInstruction;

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
}
