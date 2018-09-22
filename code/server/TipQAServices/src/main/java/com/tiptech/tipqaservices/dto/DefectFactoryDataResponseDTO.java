// LINT_TAG D9EF6C31AAE7D443C5D5715A2C043FFF2CD1E74BEE68C8242DA1E3B7F2801DC

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DefectFactoryRelDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class DefectFactoryDataResponseDTO extends BaseDTO{
    private List<DefectFactoryRelDTO> defectFactoryData;

    public List<DefectFactoryRelDTO> getDefectFactoryData() {
        return defectFactoryData;
    }

    public void setDefectFactoryData(List<DefectFactoryRelDTO> defectFactoryData) {
        this.defectFactoryData = defectFactoryData;
    }
    
}
