// LINT_TAG D9811F8D8499007127485DDB901CCCD8AB551C181D10A30EC774ACCCAE61919F

package com.tiptech.tipqadatamodel.dto;

public class FindFormGWorkOrderOperationStepsDTO {
    private long stepOrder;
    private long stepOrderSub; 
    private String operationCode;
    private String operationDesc;
    private String businessUnit;
    
    //additional fields
    private long routeRev;
    
    public FindFormGWorkOrderOperationStepsDTO() {
    }
    
    public FindFormGWorkOrderOperationStepsDTO(Object[] element){
        int i = 0;
        this.stepOrder = element[i] == null ? null : ((Number) element[i++]).longValue();
        this.stepOrderSub = element[i] == null ? null : ((Number) element[i++]).longValue();
        this.operationCode = (String) element[i++];
        this.operationDesc = (String) element[i++];
        this.businessUnit = (String) element[i++];
        this.routeRev = element[i] == null ? null : ((Number) element[i]).longValue(); i++;
    }   

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getOperationDesc() {
        return operationDesc;
    }

    public void setOperationDesc(String operationDesc) {
        this.operationDesc = operationDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRouteRev() {
        return routeRev;
    }

    public void setRouteRev(long routeRev) {
        this.routeRev = routeRev;
    }
    
}
