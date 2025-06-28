// LINT_TAG D3BB196CF9804BBFB6A6FB59FE584BF0701C4542CCACE2334B74BAF3FFC950AB

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmChangePriority;

public class ChangePriorityUpdateResponseDTO extends BaseDTO{
    private CmChangePriority changePriorityRecord;

    public CmChangePriority getChangePriorityRecord() {
        return changePriorityRecord;
    }

    public void setChangePriorityRecord(CmChangePriority changePriorityRecord) {
        this.changePriorityRecord = changePriorityRecord;
    }
}
