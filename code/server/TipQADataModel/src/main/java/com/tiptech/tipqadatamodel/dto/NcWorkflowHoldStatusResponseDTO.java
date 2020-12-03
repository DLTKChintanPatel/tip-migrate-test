// LINT_TAG 2FF301769892B0DEC7917403CEA5CE9488A8FDA2E98A80F7E9F1F9648F5B9E21
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class NcWorkflowHoldStatusResponseDTO extends BaseDTO {
    private List<NcWorkflowHoldSerialsDTO> serialList;

    public List<NcWorkflowHoldSerialsDTO> getSerialList() {
        return serialList;
    }

    public void setSerialList(List<NcWorkflowHoldSerialsDTO> serialList) {
        this.serialList = serialList;
    }
}
