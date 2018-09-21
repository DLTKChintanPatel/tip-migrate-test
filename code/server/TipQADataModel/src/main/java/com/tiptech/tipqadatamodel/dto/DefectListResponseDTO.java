// LINT_TAG 79E3F6D9701FDCEB1B6D863A858C11653983E8ABE458523FC73A6F67B263B91E

package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class DefectListResponseDTO extends BaseDTO{
    private List<NcGeneralDefectDataDTO> defectList;

    public List<NcGeneralDefectDataDTO> getDefectList() {
        return defectList;
    }

    public void setDefectList(List<NcGeneralDefectDataDTO> defectList) {
        this.defectList = defectList;
    }
}
