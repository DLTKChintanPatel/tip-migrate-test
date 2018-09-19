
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
