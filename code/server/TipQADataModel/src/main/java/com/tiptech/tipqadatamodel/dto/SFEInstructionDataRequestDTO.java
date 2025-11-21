// LINT_TAG CF81593B7D4160F7D25161AEA67C1EF7E7FB0586A7DE41357E5F23FB80636C06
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
public class SFEInstructionDataRequestDTO extends BaseRequestDTO{
    private String operationCode;
    private String partNumber;
    private String partRevision;
    private String workOrder;
    private Long stepOrder;
    private Long subStepOrder;
    private String rStatus;
    private Long specInstSn;
    private boolean includeAllRevision;
    private String businessUnit;
    private Long specInstRev;
    private String routeCode;
    private Long routeNumber;
    private Long planNumber;
    private Long planRevision;
    // private String mrpRouteRev;
    private String routingRevision;  // TFS-2506375: Renamed from mrpRouteRev
    private String alternate;
    private boolean isFromSFEInstruction;
    private String operator;
    private Long opcodeRevision;
    private Long changeEventNumber;
    private boolean checkChangeEventNumber;
    private Long GOperationHistPk;
    private boolean ignoreTransHistRelation;
    private Long gOperationPk;

    public SFEInstructionDataRequestDTO() {
        super();
    }

    public SFEInstructionDataRequestDTO(String businessUnit, Long specInstSn, Long specInstRev) {
        this.businessUnit = businessUnit;
        this.specInstSn = specInstSn;
        this.specInstRev = specInstRev;
        
    }
    
    public SFEInstructionDataRequestDTO(String operationCode, String partNumber, String partRevision, String workOrder, Long stepOrder, Long subStepOrder, String businessUnit) {
        this.operationCode = operationCode;
        this.partNumber = partNumber;
        this.partRevision = partRevision;
        this.workOrder = workOrder;
        this.stepOrder = stepOrder;
        this.subStepOrder = subStepOrder;
        super.setBusinessUnit(businessUnit);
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

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(Long subStepOrder) {
        this.subStepOrder = subStepOrder;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getrStatus() {
        return rStatus;
    }
    
    public void setSpecInstSn(long specInstSn) {
        this.specInstSn = specInstSn;
    }

    public Long getSpecInstSn() {
        return this.specInstSn;
    }
    
    public void setIncludeAllRevision(boolean includeAllRevision) {
        this.includeAllRevision = includeAllRevision;
    }

    public boolean getIncludeAllRevision() {
        return this.includeAllRevision;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getBusinessUnit() {
        return this.businessUnit;
    }

    public void setSpecInstRev(long specInstRev) {
        this.specInstRev = specInstRev;
    }

    public Long getSpecInstRev() {
        return this.specInstRev;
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

    // TFS-2506375: Renamed from getMrpRouteRev/setMrpRouteRev
    public String getRoutingRevision() {
        return routingRevision;
    }

    public void setRoutingRevision(String routingRevision) {
        this.routingRevision = routingRevision;
    }

    public String getAlternate() {
        return alternate;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
    }

    public boolean isIsFromSFEInstruction() {
        return isFromSFEInstruction;
    }

    public void setIsFromSFEInstruction(boolean isFromSFEInstruction) {
        this.isFromSFEInstruction = isFromSFEInstruction;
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

    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public Long getOpcodeRevision() {
        return opcodeRevision;
    }

    public void setOpcodeRevision(Long opcodeRevision) {
        this.opcodeRevision = opcodeRevision;
    }

    public boolean validate() throws Exception {
        boolean result;
        if (this.getOperationCode() == null && this.getBusinessUnit() == null && this.getPartNumber() == null && this.getPartRevision() == null && this.getStepOrder() == null && this.getSubStepOrder() == null && this.getWorkOrder() == null) {
            String message = "Query request expects a value for the following : \nReceived the values :\nConditions : ";
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    public Long getChangeEventNumber() {
        return changeEventNumber;
    }

    public void setChangeEventNumber(Long changeEventNumber) {
        this.changeEventNumber = changeEventNumber;
    }

    public boolean isCheckChangeEventNumber() {
        return checkChangeEventNumber;
    }

    public void setCheckChangeEventNumber(boolean checkChangeEventNumber) {
        this.checkChangeEventNumber = checkChangeEventNumber;
    }

    public Long getGOperationHistPk() {
        return GOperationHistPk;
    }

    public void setGOperationHistPk(Long GOperationHistPk) {
        this.GOperationHistPk = GOperationHistPk;
    }

    public boolean isIgnoreTransHistRelation() {
        return ignoreTransHistRelation;
    }

    public void setIgnoreTransHistRelation(boolean ignoreTransHistRelation) {
        this.ignoreTransHistRelation = ignoreTransHistRelation;
    }

    public Long getgOperationPk() {
        return gOperationPk;
    }

    public void setgOperationPk(Long gOperationPk) {
        this.gOperationPk = gOperationPk;
    }
}
