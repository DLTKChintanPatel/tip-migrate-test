// LINT_TAG 57CF818977DEE15AEF1D8059ADF03D1D69D97EF3BBB3AF8AB1A6806D6ED2CA5F
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetRouteCodeByPlanRequestDTO extends BaseRequestDTO{
    private Long planNumber;
    private Long planRevision;
    private String routeCode;

    public GetRouteCodeByPlanRequestDTO() {
    }

    public Long getPlanNumber() {
        return (planNumber != null ? planNumber : 0L);
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = (planNumber != null ? planNumber : 0L);
    }

    public Long getPlanRevision() {
        return (planRevision != null ? planRevision : 0L);
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = (planRevision != null ? planRevision : 0L);
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate();
        if (this.getPlanNumber()== null) {
            String message = "Request expects a value for the following : \nReceived the values :\nPlan Number : " + getPlanNumber();
            throw new IllegalArgumentException(message);
        }
        if (this.getPlanRevision()== null) {
            String message = "Request expects a value for the following : \nReceived the values :\nPlan Revision : " + getPlanRevision();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
