// LINT_TAG 884D8717F32356BA225767E28254298134D924F039E40E3542F6F2C1C30B6A99

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcGeneralDefectLocationDataDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class DefectLocationListResponseDTO extends BaseDTO{
    private List<NcGeneralDefectLocationDataDTO> defectLocationList; 

    public List<NcGeneralDefectLocationDataDTO> getDefectLocationList() {
        return defectLocationList;
    }

    public void setDefectLocationList(List<NcGeneralDefectLocationDataDTO> defectLocationList) {
        this.defectLocationList = defectLocationList;
    }

}
