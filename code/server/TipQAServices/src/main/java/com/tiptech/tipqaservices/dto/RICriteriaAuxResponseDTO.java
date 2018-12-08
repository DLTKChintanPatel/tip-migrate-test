// LINT_TAG 3CCBB18D9F4962441EA458C137564EBAD35021B888608EDBBC0E6C5F1B46312E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RiToolUsageDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class RICriteriaAuxResponseDTO extends BaseDTO {

    private List<GDefectCodes> defectCodes;
    private List<RiToolUsageDTO> toolList;

    public RICriteriaAuxResponseDTO() {
    }

    public List<GDefectCodes> getDefectCodes() {
        return defectCodes;
    }

    public void setDefectCodes(List<GDefectCodes> defectCodes) {
        this.defectCodes = defectCodes;
    }

    public List<RiToolUsageDTO> getToolList() {
        return toolList;
    }

    public void setToolList(List<RiToolUsageDTO> toolList) {
        this.toolList = toolList;
    }

}
