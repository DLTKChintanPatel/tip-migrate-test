// LINT_TAG B8FFD8BB03651A4208CED8D9FC3937A68C46FBBA8049C6C40533BFAA04A32DF4
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SfeWorkOrderPriority;
import java.util.List;

public class SfeWorkOrderPriorityListResponseDTO extends BaseDTO {
    List<SfeWorkOrderPriority> sfeWorkOrderPriorityList;

    public List<SfeWorkOrderPriority> getSfeWorkOrderPriorityList() {
        return sfeWorkOrderPriorityList;
    }

    public void setSfeWorkOrderPriorityList(List<SfeWorkOrderPriority> sfeWorkOrderPriorityList) {
        this.sfeWorkOrderPriorityList = sfeWorkOrderPriorityList;
    }
}
