// LINT_TAG 35417D107C2B789E40E6E5B656C6CEE9A9098E872D04CB1D55F3DFB3C3B01FE2
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SfePriority;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class SfePriorityResponseDTO extends BaseDTO {
    private SfePriority sfePriority;
    private Long prioritySequence;

    public SfePriority getSfePriority() {
        return sfePriority;
    }

    public Long getPrioritySequence() {
        return prioritySequence;
    }

    public void setPrioritySequence(Long prioritySequence) {
        this.prioritySequence = (prioritySequence == null) ? 0L : prioritySequence;
    }

    public void setSfePriority(SfePriority sfePriority) {
        this.sfePriority = sfePriority;
    }
}
