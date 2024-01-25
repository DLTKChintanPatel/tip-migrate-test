// LINT_TAG E2AAE18938BB6220AA73EE79B68F1045302CF3A9DD4D723D6E9A9242540601D5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;



/**
 *
 * @author rs
 */
public class WorkInstructionListRequestDTO extends BaseRequestDTO{
   
    private String operationCode;
    private String partNumber;
    private String partRevision;
    private String workOrder;
    private String businessUnit;    
    private Long stepOrder;
    private Long stepOrderSub;
    private String routeCode;
    private Long routeNumber;
    private Long planNumber;
    private Long planRevision;
    private Long opcodeRevision;
    private boolean manageByRoute = false;
    private Long GOperationHistPk;

    public WorkInstructionListRequestDTO() {}

    public WorkInstructionListRequestDTO(String operationCode, String partNumber, String partRevision, String workOrder, String businessUnit, Long stepOrder, Long stepOrderSub, Long planNumber, Long planRevision, boolean manageByRoute) {
        this.operationCode = operationCode;
        this.partNumber = partNumber;
        this.partRevision = partRevision;
        this.workOrder = workOrder;
        this.businessUnit = businessUnit;
        this.stepOrder = stepOrder;
        this.stepOrderSub = stepOrderSub;
        this.planNumber = planNumber;
        this.planRevision = planRevision;
        this.manageByRoute = manageByRoute;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public Long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(Long routeNumber) {
        this.routeNumber = routeNumber;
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

    public boolean isManageByRoute() {
        return manageByRoute;
    }

    public void setManageByRoute(boolean manageByRoute) {
        this.manageByRoute = manageByRoute;
    }

    public Long getOpcodeRevision() {
        return opcodeRevision;
    }

    public void setOpcodeRevision(Long opcodeRevision) {
        this.opcodeRevision = opcodeRevision;
    }

    public Long getGOperationHistPk() {
        return GOperationHistPk;
    }

    public void setGOperationHistPk(Long GOperationHistPk) {
        this.GOperationHistPk = GOperationHistPk;
    }
}
