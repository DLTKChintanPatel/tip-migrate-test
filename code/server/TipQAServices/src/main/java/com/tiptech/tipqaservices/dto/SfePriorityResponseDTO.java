// LINT_TAG 3241F5E94EA426073AE0C5D490230C8E31C2BE52FE1961533BC9F809CDD31F93
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SfePriority;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class SfePriorityResponseDTO extends BaseDTO {
    private SfePriority sfePriority;

    public SfePriority getSfePriority() {
        return sfePriority;
    }

    public void setSfePriority(SfePriority sfePriority) {
        this.sfePriority = sfePriority;
    }
}
