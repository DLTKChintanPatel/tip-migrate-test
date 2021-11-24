// LINT_TAG EAD70ECC4370F6DA5164C0369347EE031C6B2720E1AC75E8C0106B2E2A948331
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class GetCustomElementsFromBothOpAndSpecInstResponseDTO extends BaseDTO {
    List<CustomElementDTO> customElementsFromOpAndSpecInst;

    public List<CustomElementDTO> getCustomElementsFromOpAndSpecInst() {
        return customElementsFromOpAndSpecInst;
    }

    public void setCustomElementsFromOpAndSpecInst(List<CustomElementDTO> customElementsFromOpAndSpecInst) {
        this.customElementsFromOpAndSpecInst = customElementsFromOpAndSpecInst;
    }

}
