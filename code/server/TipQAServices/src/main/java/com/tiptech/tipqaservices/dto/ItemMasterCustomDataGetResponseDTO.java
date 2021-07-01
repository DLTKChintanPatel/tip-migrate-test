// LINT_TAG E188AE504849F824690C002E7950B8EB94763C2BE8C3A7462B3DF706E6C39A54
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ImCustomData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class ItemMasterCustomDataGetResponseDTO extends BaseDTO {
    List<ImCustomData> customElementsData;

    public List<ImCustomData> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<ImCustomData> customElementsData) {
        this.customElementsData = customElementsData;
    }

}
