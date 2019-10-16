// LINT_TAG A919638A96439BA6DD5560FE9BC690A8354F2084CF620B1FD9765672BB6E5364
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
