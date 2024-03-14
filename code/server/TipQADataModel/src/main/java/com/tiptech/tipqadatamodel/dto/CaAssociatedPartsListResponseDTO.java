// LINT_TAG FE20A5A99EB52C7A555F6F632860A735F7F117FBD01F18D7A33FF50570AA1073
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class CaAssociatedPartsListResponseDTO extends BaseDTO {
    private List<CaAssociatedPartsDTO> caAssociatedPartsList;

    public List<CaAssociatedPartsDTO> getCaAssociatedPartsList() {
        return caAssociatedPartsList;
    }

    public void setCaAssociatedPartsList(List<CaAssociatedPartsDTO> caAssociatedPartsList) {
        this.caAssociatedPartsList = caAssociatedPartsList;
    }
}
