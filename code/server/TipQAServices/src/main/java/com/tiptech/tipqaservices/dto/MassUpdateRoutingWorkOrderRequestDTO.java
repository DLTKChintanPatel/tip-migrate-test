// LINT_TAG 4AF5C2FB4CB9D305BB4375620C9F61FE43C088B3F2CC57C2E3CD622EAE19F7FA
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
