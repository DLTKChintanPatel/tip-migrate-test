// LINT_TAG 188D5970F682DD6A49D5D64DF495617986C53CCCDAC2BF403571F0D4655CE51B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class MfgPlanApplyRoutingStepsRequestDTO extends BaseRequestDTO{
    private Long planNumber;
    private Long planRevision;
    private String mrpRouteRev;
    private Long specInstSn;
    private String operationCode;
    private GRouteCode routeCode;
    private List<GRouteOperationSteps> operationSteps;
    private List<String> forceCloneOperationList;

    public Long getPlanNumber() {
        return (planNumber != null ? planNumber : 0L);
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = (planNumber != null ? planNumber : 0L);
    }

    public Long getPlanRevision() {
        return (planRevision != null ? planRevision : 0L);
    }

    public String getMrpRouteRev() {
        return mrpRouteRev;
    }

    public void setMrpRouteRev(String mrpRouteRev) {
        this.mrpRouteRev = mrpRouteRev;
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = (planRevision != null ? planRevision : 0L);
    }

    public GRouteCode getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(GRouteCode routeCode) {
        this.routeCode = routeCode;
    }

    public List<GRouteOperationSteps> getOperationSteps() {
        return operationSteps;
    }

    public void setOperationSteps(List<GRouteOperationSteps> operationSteps) {
        this.operationSteps = operationSteps;
    }

    public Long getSpecInstSn() {
        return specInstSn;
    }

    public void setSpecInstSn(Long specInstSn) {
        this.specInstSn = specInstSn;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public List<String> getForceCloneOperationList() {
        return forceCloneOperationList;
    }

    public void setForceCloneOperationList(List<String> forceCloneOperationList) {
        this.forceCloneOperationList = forceCloneOperationList;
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
