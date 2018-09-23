// LINT_TAG D0A379A3526216807840A351773826411A3C2A62EB2C6F1163F562F3AF3E8020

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
