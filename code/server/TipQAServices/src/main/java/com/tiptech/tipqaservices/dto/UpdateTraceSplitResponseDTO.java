// LINT_TAG 31EF9D80CBE2E5FE015D20943DF331B60258823E89DF655F3F033C17648BE5E5

package com.tiptech.tipqaservices.dto;

import java.util.List;

/**
 *
 * @author Chintan
 */
public class UpdateTraceSplitResponseDTO extends NcBaseDTO{
    private List<TraceableElementDTO> serialMaster;

    public List<TraceableElementDTO> getSerialMaster() {
        return serialMaster;
    }

    public void setSerialMaster(List<TraceableElementDTO> serialMaster) {
        this.serialMaster = serialMaster;
    }
}
