// LINT_TAG 724DAFE4718609B5053169954793E7AD362D83AE4C7349F292ED5A18A54353F7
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
