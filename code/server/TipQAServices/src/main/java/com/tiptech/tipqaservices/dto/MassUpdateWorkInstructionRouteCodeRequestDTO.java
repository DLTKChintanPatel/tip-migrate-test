// LINT_TAG E677F5534D10124D80091FE9FA11BA00E9BE9982F52219C2477B2C0678E127EB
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
