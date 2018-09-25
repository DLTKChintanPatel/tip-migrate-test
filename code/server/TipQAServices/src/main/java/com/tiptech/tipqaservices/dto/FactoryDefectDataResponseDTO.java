// LINT_TAG AD333A767CAB12B83F0FAD86A18256414B140B11AF996852DD87A8323F6579D3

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
