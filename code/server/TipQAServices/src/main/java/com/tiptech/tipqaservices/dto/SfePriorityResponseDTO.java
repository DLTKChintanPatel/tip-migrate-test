// LINT_TAG BFC91362E5229190A570E74BC42E0D1855255C4B5C3C709027EEE13C2E248AEC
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
