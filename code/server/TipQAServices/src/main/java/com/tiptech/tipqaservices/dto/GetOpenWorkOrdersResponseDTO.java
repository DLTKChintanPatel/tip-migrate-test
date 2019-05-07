// LINT_TAG C10445467F73A8647119C2AA56C034401D62F1E50AD7BADA0B5B7A3DF598F5F9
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
