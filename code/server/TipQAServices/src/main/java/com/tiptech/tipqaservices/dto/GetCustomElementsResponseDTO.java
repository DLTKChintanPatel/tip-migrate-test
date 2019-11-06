// LINT_TAG CBAEBCE4B03588F493E2DE97A7DD706ECDF57DD127C76604569B3F37A9B4BBBB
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
