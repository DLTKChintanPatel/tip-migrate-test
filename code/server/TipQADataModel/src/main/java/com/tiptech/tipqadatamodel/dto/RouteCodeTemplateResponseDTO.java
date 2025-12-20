// LINT_TAG BBD197A2FD7FE2476E5F92AA07F93D7BEAEF66256C29579775661EB64DADEEAC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author Dhaivat
 */
public class RouteCodeTemplateResponseDTO {
    private String selected;
    private String updated;
    private String routeCode;
    private String routeDesc;
    private long auditTrailRevision;
    private long routeNumber;
    private String operationCode;
    private String launchExternalType;
    private String opControlInspection;
    private String opControlManufacturing;
    private String opControlOsp;
    private long stepOrder;
    private String stepOrderDesc;
    private long stepOrderSub;
    private String reworkStep;
    private String businessUnit;
    private long opcodeRevision;
    private String hostOrganization;
    private long planNumber;
    private long planRevision;
    private String routingRevision;  // TFS-2506375: Renamed from mrpRouteRev
    private String alternate;

    public RouteCodeTemplateResponseDTO() {
    }
    
    public RouteCodeTemplateResponseDTO(Object[] element) {
        this.selected = (String) element[0];
        this.updated = (String) element[1];
        this.routeCode = (String)(element[2]);
        this.routeDesc = (String)element[3];
        this.auditTrailRevision = (element[4] != null)?((BigDecimal)element[4]).longValueExact() : 0;
        this.routeNumber  = (element[5] != null)?((BigDecimal)element[5]).longValueExact() : 0;
        this.operationCode  = (String)element[6];
        this.launchExternalType = (String)element[7];
        this.opControlInspection = (String)element[8];
        this.opControlManufacturing = (String)element[9];
        this.opControlOsp = (String)element[10];
        this.stepOrder = (element[11] != null)?((BigDecimal)element[11]).longValueExact() : 0;
        this.stepOrderDesc = (String)element[12];
        this.stepOrderSub = (element[13] != null)?((BigDecimal)element[13]).longValueExact() : 0;
        this.reworkStep = (String)element[14];
        this.businessUnit = (String)element[15];
        this.opcodeRevision = (element[16] != null)?((BigDecimal)element[16]).longValueExact() : 0;
        this.hostOrganization = (String)element[17];
        this.planNumber = (element[18] != null)?((BigDecimal)element[18]).longValueExact() : 0;
        this.planRevision = (element[19] != null)?((BigDecimal)element[19]).longValueExact() : 0;
        this.routingRevision = (String)element[20];  // TFS-2506375: Renamed from mrpRouteRev
        this.alternate = (String)element[21];
    }
    
    

    public String getSelected() {
        return selected;
    }

    public void setSelected(String selected) {
        this.selected = selected;
    }

    public String getUpdated() {
        return updated;
    }

    public void setUpdated(String updated) {
        this.updated = updated;
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public String getRouteDesc() {
        return routeDesc;
    }

    public void setRouteDesc(String routeDesc) {
        this.routeDesc = routeDesc;
    }

    public long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(long routeNumber) {
        this.routeNumber = routeNumber;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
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

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getStepOrderDesc() {
        return stepOrderDesc;
    }

    public void setStepOrderDesc(String stepOrderDesc) {
        this.stepOrderDesc = stepOrderDesc;
    }

    public long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getReworkStep() {
        return reworkStep;
    }

    public void setReworkStep(String reworkStep) {
        this.reworkStep = reworkStep;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getOpcodeRevision() {
        return opcodeRevision;
    }

    public void setOpcodeRevision(long opcodeRevision) {
        this.opcodeRevision = opcodeRevision;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }
    
    public long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(long planNumber) {
        this.planNumber = planNumber;
    }

    public long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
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

    public long getAuditTrailRevision() {
        return auditTrailRevision;
    }

    public void setAuditTrailRevision(long auditTrailRevision) {
        this.auditTrailRevision = auditTrailRevision;
    }
    
}
