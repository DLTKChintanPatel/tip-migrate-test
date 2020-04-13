// LINT_TAG B8FD9AD3D91FBC40D84E866BBEBA63FCE2F7DE586EB48A03CA362738CADB4D38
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
