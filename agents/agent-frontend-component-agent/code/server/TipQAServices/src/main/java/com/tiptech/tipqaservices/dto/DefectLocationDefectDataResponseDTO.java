// LINT_TAG D7C30A65B32BB71B0728D6B79EE3F18D35E1590747DAFEDA5525AF7765DCBE70
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DefectLocationDefectRelDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class DefectLocationDefectDataResponseDTO extends BaseDTO {

    private List<DefectLocationDefectRelDTO> defectLocationDefectData;

    public List<DefectLocationDefectRelDTO> getDefectLocationDefectData() {
        return defectLocationDefectData;
    }

    public void setDefectLocationDefectData(List<DefectLocationDefectRelDTO> defectLocationDefectData) {
        this.defectLocationDefectData = defectLocationDefectData;
    }
    
}
