// LINT_TAG 7ABF3ABAE8B669D17F761FA8F8FF67B86EB9BB97216887E882D6DD5B2271E132
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class GetOpenWorkOrdersResponseDTO extends BaseDTO{
    List<GWorkOrders> workOrderList;

    public GetOpenWorkOrdersResponseDTO() {
    }

    public List<GWorkOrders> getWorkOrderList() {
        return workOrderList;
    }

    public void setWorkOrderList(List<GWorkOrders> workOrderList) {
        this.workOrderList = workOrderList;
    }
    
}
