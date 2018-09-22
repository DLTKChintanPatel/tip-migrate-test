// LINT_TAG 891B96E888AD7739FF12E7EF8EA9D7F0ECE645FAC45042DE3F71969D7643163F

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DefectFactoryRelDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class FactoryDefectDataResponseDTO extends BaseDTO{
    private List<DefectFactoryRelDTO> factoryDefectData;

    public List<DefectFactoryRelDTO> getFactoryDefectData() {
        return factoryDefectData;
    }

    public void setFactoryDefectData(List<DefectFactoryRelDTO> factoryDefectData) {
        this.factoryDefectData = factoryDefectData;
    }
    
}
