// LINT_TAG 53B9D92F4C3E7B14F9E6A62E898194AE50A5D60CA4AAA16ED39DBC333BC6A4AD

package com.tiptech.tipqadatamodel.dto;

public class FindFormGWorkOrderOperationStepsDTO {
    private long stepOrder;
    private long stepOrderSub; 
    private String operationCode;
    private String operationDesc;
    private String businessUnit;
    private String workOrder;
    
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
        this.workOrder = (String) element[i++];
    }   

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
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
