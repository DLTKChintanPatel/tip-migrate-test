// LINT_TAG 418983777FE98C4D6224B6E4D113F61883F2D2DA0856557F4E217BDC391E557E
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
