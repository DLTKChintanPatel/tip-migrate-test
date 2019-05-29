// LINT_TAG 49CAF00B051717049CDA9B719D2484F5AA4FE953C9224326F14DE43972827E3B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class MassUpdateWorkInstructionRouteCodeRequestDTO extends BaseRequestDTO {

    private List<GRouteCode> routeCodeList;
    private SnSpecInstructions specificInstruction;

    public List<GRouteCode> getRouteCodeList() {
        return routeCodeList;
    }

    public void setRouteCodeList(List<GRouteCode> routeCodeList) {
        this.routeCodeList = routeCodeList;
    }

    public SnSpecInstructions getSpecificInstruction() {
        return specificInstruction;
    }

    public void setSpecificInstruction(SnSpecInstructions specificInstruction) {
        this.specificInstruction = specificInstruction;
    }

    public MassUpdateWorkInstructionRouteCodeRequestDTO() {
    }
}
