package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SfeWorkOrderPriority;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class GetSfeWorkOrderPriorityListResponseDTO extends BaseDTO {
    private List<SfeWorkOrderPriority> sfeWorkOrderPriorityList;

    public List<SfeWorkOrderPriority> getSfeWorkOrderPriorityList() {
        return sfeWorkOrderPriorityList;
    }

    public void setSfeWorkOrderPriorityList(List<SfeWorkOrderPriority> sfeWorkOrderPriorityList) {
        this.sfeWorkOrderPriorityList = sfeWorkOrderPriorityList;
    }
}
