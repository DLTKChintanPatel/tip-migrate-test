// LINT_TAG A0903197E738911304B1100B18AA557268F734425F235FABCB8F1C75292320AA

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
