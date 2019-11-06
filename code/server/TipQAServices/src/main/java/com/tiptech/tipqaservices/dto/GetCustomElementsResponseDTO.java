// LINT_TAG E4423DC188282542340B49D78C0939A93DC1B39BF30D56789F21704E31BA7DE3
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
