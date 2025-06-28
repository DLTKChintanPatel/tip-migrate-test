// LINT_TAG 722592A0B1A36A1ABEB843C7A95B62EC001D556130371E05289DEEE2B4FDE550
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
