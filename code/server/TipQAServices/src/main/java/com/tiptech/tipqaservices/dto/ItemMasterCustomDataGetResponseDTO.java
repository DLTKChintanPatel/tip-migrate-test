// LINT_TAG A8F395AA258AD460A5594DC6EF33E75AE60027446744EDB64FE925FBE1523850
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
