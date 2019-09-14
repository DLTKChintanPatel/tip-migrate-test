// LINT_TAG 8B0871B50E46862E1DCFEFCB00DF28C8FC4468EEF3C2DF6C3CD178960E5A8CB0
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class GRouteOperationStepsDetailsDTO {

    private Long stepOrder;
    private String stepOrderDesc;
    private Long stepOrderSub;
    private String operationCode;
    private String operationDesc;
    private String launchExternalType;
    private String opControlInspection;
    private String opControlManufacturing;
    private String opControlOsp;
    private Long opcodeRevision;
    private String reworkStep;
    private String altOperation;
    private String fromHost;
    private Long routingSequenceId;
    private Long routeNumber;
    private BigDecimal operationHours;
    private String businessUnit;

    public GRouteOperationStepsDetailsDTO() {
    }

    public GRouteOperationStepsDetailsDTO(Object[] element) {
        int i = 0;
        this.stepOrder = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.stepOrderDesc = (String) element[i++];
        this.stepOrderSub = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.operationCode = (String) element[i++];
        this.operationDesc = (String) element[i++];
        this.launchExternalType = (String) element[i++];
        this.opControlInspection = (String) element[i++];
        this.opControlManufacturing = (String) element[i++];
        this.opControlOsp = (String) element[i++];
        this.opcodeRevision = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.reworkStep = (String) element[i++];
        this.altOperation = (String) element[i++];
        this.fromHost = (String) element[i++];
        this.routingSequenceId = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.routeNumber = element[i] == null ? null : ((Number) element[i]).longValue();
        i++;
        this.operationHours = element[i] != null ? new BigDecimal(((Number)element[i]).toString()) : BigDecimal.ZERO;
        i++;
        this.businessUnit = (String) element[i++];

    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getStepOrderDesc() {
        return stepOrderDesc;
    }

    public void setStepOrderDesc(String stepOrderDesc) {
        this.stepOrderDesc = stepOrderDesc;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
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

    public String getLaunchExternalType() {
        return launchExternalType;
    }

    public void setLaunchExternalType(String launchExternalType) {
        this.launchExternalType = launchExternalType;
    }

    public String getOpControlInspection() {
        return opControlInspection;
    }

    public void setOpControlInspection(String opControlInspection) {
        this.opControlInspection = opControlInspection;
    }

    public String getOpControlManufacturing() {
        return opControlManufacturing;
    }

    public void setOpControlManufacturing(String opControlManufacturing) {
        this.opControlManufacturing = opControlManufacturing;
    }

    public String getOpControlOsp() {
        return opControlOsp;
    }

    public void setOpControlOsp(String opControlOsp) {
        this.opControlOsp = opControlOsp;
    }

    public Long getOpcodeRevision() {
        return opcodeRevision;
    }

    public void setOpcodeRevision(Long opcodeRevision) {
        this.opcodeRevision = opcodeRevision;
    }

    public String getReworkStep() {
        return reworkStep;
    }

    public void setReworkStep(String reworkStep) {
        this.reworkStep = reworkStep;
    }

    public String getAltOperation() {
        return altOperation;
    }

    public void setAltOperation(String altOperation) {
        this.altOperation = altOperation;
    }

    public String getFromHost() {
        return fromHost;
    }

    public void setFromHost(String fromHost) {
        this.fromHost = fromHost;
    }

    public Long getRoutingSequenceId() {
        return routingSequenceId;
    }

    public void setRoutingSequenceId(Long routingSequenceId) {
        this.routingSequenceId = routingSequenceId;
    }

    public Long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(Long routeNumber) {
        this.routeNumber = routeNumber;
    }

    public BigDecimal getOperationHours() {
        return operationHours;
    }

    public void setOperationHours(BigDecimal operationHours) {
        this.operationHours = operationHours;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
}
