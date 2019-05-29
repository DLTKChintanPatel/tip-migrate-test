// LINT_TAG ADD8163C30EE21B6CDD50E25F002971E6D7278E0EC0D513FE307A2AB24AC5E3C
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
