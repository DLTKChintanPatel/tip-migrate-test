// LINT_TAG C1F4BE6A35C02DC4B10779FED5BA46DE6E8864AC0E04FA1A69D9B3BC79459B8F
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetRouteCodeByPlanRequestDTO extends BaseRequestDTO{
    private Long planNumber;
    private Long planRevision;

    public GetRouteCodeByPlanRequestDTO() {
    }

    public Long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = planNumber;
    }

    public Long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = planRevision;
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
