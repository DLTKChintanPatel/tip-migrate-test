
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
