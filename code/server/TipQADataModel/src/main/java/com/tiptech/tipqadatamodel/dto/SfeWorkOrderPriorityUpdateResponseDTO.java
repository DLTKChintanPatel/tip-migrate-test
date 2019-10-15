// LINT_TAG 3584495BDCB73142FCD545B3FE629950BCC737480C0198BCDAAF38F070187996
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SfeWorkOrderPriority;

public class SfeWorkOrderPriorityUpdateResponseDTO extends BaseDTO {
    
    private SfeWorkOrderPriority record;

    public SfeWorkOrderPriority getRecord() {
        return record;
    }

    public void setRecord(SfeWorkOrderPriority record) {
        this.record = record;
    }
    
}
