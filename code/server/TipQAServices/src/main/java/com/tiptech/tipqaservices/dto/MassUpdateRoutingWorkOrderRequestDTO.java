// LINT_TAG AE461B045788B407FB24ACF5D4C1B231C212AA2C9014934C6FA2D958EDB3841A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class MassUpdateRoutingWorkOrderRequestDTO extends BaseRequestDTO {

    private List<GWorkOrders> workOrderList;
    private GRouteCode routeCode;
    private Long newRouteCodeRev;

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

    public Long getNewRouteCodeRev() {
        return newRouteCodeRev;
    }

    public void setNewRouteCodeRev(Long newRouteCodeRev) {
        this.newRouteCodeRev = newRouteCodeRev;
    }

    public MassUpdateRoutingWorkOrderRequestDTO() {
    }

}
