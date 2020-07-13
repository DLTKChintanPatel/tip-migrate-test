// LINT_TAG EBA1A4002631268CAAAB02DD828E4B19C409F67478FFE2255FA84C7B1ACA701F
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CustomElementGetSaveDataForMultipleStepsResponseDTO extends BaseDTO {
    List<StepCustomElementSaveDataDTO> stepsCustomElementsData;

    public List<StepCustomElementSaveDataDTO> getStepsCustomElementsData() {
        return stepsCustomElementsData;
    }

    public void setStepsCustomElementsData(List<StepCustomElementSaveDataDTO> stepsCustomElementsData) {
        this.stepsCustomElementsData = stepsCustomElementsData;
    }

}
