// LINT_TAG 4E53EC1A4B0A9E254C35716B9F36901ED98DE46F24803776454DCA9539C1606E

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
