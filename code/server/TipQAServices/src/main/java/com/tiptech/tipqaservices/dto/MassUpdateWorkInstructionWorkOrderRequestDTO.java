// LINT_TAG F9C2DF2AA77686DA8952F56BFA71F51278BE17B6E3E9633CAD6A01AD698F7197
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
