// LINT_TAG D87F511D94167440FDEE64B1DBEACBC9E17524414B177A31CEB169CA3A1D97B9
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SfeWorkOrderPriority;

public class SfeWorkOrderPriorityUpdateResponseDTO extends BaseDTO {
    private SfeWorkOrderPriority sfeWorkOrderPriority;

    public SfeWorkOrderPriority getSfeWorkOrderPriority() {
        return sfeWorkOrderPriority;
    }

    public void setSfeWorkOrderPriority(SfeWorkOrderPriority sfeWorkOrderPriority) {
        this.sfeWorkOrderPriority = sfeWorkOrderPriority;
    }
}
