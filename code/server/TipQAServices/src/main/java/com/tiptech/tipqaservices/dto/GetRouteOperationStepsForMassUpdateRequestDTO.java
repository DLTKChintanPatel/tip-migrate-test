// LINT_TAG 871809A72287122ED3E6F37E36E12B0B90E978885895E2DF341F8D925F117D53
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetRouteOperationStepsForMassUpdateRequestDTO extends BaseRequestDTO {

    private String routeCode;
    private Long routeRev;
    private Long routeNumber;
    private Long routingSequenceId;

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
