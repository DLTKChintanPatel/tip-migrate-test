// LINT_TAG 3E34B8C224046FBDBB9D6C3B45AA7F5D51CF19374339F3DA2187319A0A8EF19A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SrCustomData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class SrCustomDataGetResponseDTO extends BaseDTO {
    private List<SrCustomData> customElementsData;

    public List<SrCustomData> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<SrCustomData> customElementsData) {
        this.customElementsData = customElementsData;
    }
}
