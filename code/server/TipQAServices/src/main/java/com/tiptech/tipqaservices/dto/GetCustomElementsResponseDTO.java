// LINT_TAG E5FA1E5D21569118ADFFE0EBC9D1D99F28C94F46ADB47F4784921797F3C068F5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class GetCustomElementsResponseDTO extends BaseDTO {
    private List<CustomElementDTO> elements;

    public List<CustomElementDTO> getElements() {
        return elements;
    }

    public void setElements(List<CustomElementDTO> elements) {
        this.elements = elements;
    }
}
