// LINT_TAG 775B22799F9380DCAF0D2C4DA0B3F7B9DEE78A41183164E9556284A2DB3E2484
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
