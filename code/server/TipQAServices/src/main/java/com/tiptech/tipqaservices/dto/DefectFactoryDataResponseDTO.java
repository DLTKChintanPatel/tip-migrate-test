// LINT_TAG 68B29EB22087516FA9A96466C71C77E3B86F97CA8645847ECB514ADA46442474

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
