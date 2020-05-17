// LINT_TAG B0A327CB124CD3A77B3F68CB5F832DC67AC59A0622E5D66EF74FFE2F012A9623
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class GetToolsForLabelResponseDTO extends BaseDTO {

    private List<GtMaster> toolList;

    public List<GtMaster> getToolList() {
        return toolList;
    }

    public void setToolList(List<GtMaster> toolList) {
        this.toolList = toolList;
    }
}
