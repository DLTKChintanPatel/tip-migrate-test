// LINT_TAG 189A734558D0F9681CE0061C6519583026480F5D8931A2DB3BF2C89ADB3F9498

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
