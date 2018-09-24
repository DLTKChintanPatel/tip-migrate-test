// LINT_TAG F2F427AA84CEA5764360BEE40A2674BB5E49526BF273DB2BFE61C5C991D389EC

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
