// LINT_TAG F65B87FC4FB0DD3A438143DCC058F60FF65B1D953D3E64900E8E479357602B2B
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
