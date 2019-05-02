// LINT_TAG D18A878194EE122629CD119A8B464E383F7F0D8778F530CC7D3E9B591EC47345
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
