package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rjw
 */
public class GWorkOrdersListDTO extends BaseDTO{
    private List<GWorkOrders> workOrderList;

    public List<GWorkOrders> getWorkOrderList() {
        return workOrderList;
    }

    public void setWorkOrderList(List<GWorkOrders> workOrderList) {
        this.workOrderList = workOrderList;
    }

}
