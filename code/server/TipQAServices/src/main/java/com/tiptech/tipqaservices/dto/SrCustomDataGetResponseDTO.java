// LINT_TAG 290B443A4A73EF8F82E7E1E2EFEE4621963C704E3D852AA5A081AA9434F76047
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
