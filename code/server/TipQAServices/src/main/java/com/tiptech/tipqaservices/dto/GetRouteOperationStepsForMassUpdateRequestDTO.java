// LINT_TAG 9B41CA2C2B0EE360FA2CFFE80BC1AD0EE36BFEF0C0D5EB740AA4F7251DE2E734
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetRouteOperationStepsForMassUpdateRequestDTO extends BaseRequestDTO {

    private String routeCode;
    private Long routeRev;
    private Long routeNumber;
    private Long routingSequenceId;
    private long planNumber;
    private long planRevision;

    public long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(long planNumber) {
        this.planNumber = planNumber;
    }

    public long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
    }
    

    public GetRouteOperationStepsForMassUpdateRequestDTO() {
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public Long getRouteRev() {
        return routeRev;
    }

    public void setRouteRev(Long routeRev) {
        this.routeRev = routeRev;
    }

    public Long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(Long routeNumber) {
        this.routeNumber = routeNumber;
    }

    public Long getRoutingSequenceId() {
        return routingSequenceId;
    }

    public void setRoutingSequenceId(Long routingSequenceId) {
        this.routingSequenceId = routingSequenceId;
    }

}
