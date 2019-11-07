// LINT_TAG EDEBD43DF51A009273863D8E5323553CA653E59EF820AC89060D625A12BD12DB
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
