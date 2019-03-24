// LINT_TAG 1DDE2C416DB4D456A948ED6F9C720ED7114847CB7FC0B0352B03A670ECFDA8BD
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class MassUpdateRoutingWorkOrderRequestDTO extends BaseRequestDTO {

    private List<GWorkOrders> workOrderList;
    private GRouteCode routeCode;

    public List<GWorkOrders> getWorkOrderList() {
        return workOrderList;
    }

    public void setWorkOrderList(List<GWorkOrders> workOrderList) {
        this.workOrderList = workOrderList;
    }

    public GRouteCode getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(GRouteCode routeCode) {
        this.routeCode = routeCode;
    }

    public MassUpdateRoutingWorkOrderRequestDTO() {
    }

}
