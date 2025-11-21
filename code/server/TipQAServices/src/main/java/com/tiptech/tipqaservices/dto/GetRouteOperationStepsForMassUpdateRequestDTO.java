// LINT_TAG 853CB551DA0E37F97E8D6ACFCB785953C6508B1F543BE0414404FAC86FEA2F2E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class GetRouteOperationStepsForMassUpdateRequestDTO extends BaseRequestDTO {

    private String routeCode;
    private Long auditTrailRevision;
    private Long routeNumber;
    private Long routingSequenceId;
    private long planNumber;
    private long planRevision;
    private String routingRevision;
    private String alternate;
    private List<String> launchExternalTypeList;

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
    

    public GetRouteOperationStepsForMassUpdateRequestDTO() {
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public Long getAuditTrailRevision() {
        return auditTrailRevision;
    }

    public void setAuditTrailRevision(Long auditTrailRevision) {
        this.auditTrailRevision = auditTrailRevision;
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

    public List<String> getLaunchExternalTypeList() {
        return launchExternalTypeList;
    }

    public void setLaunchExternalTypeList(List<String> launchExternalTypeList) {
        this.launchExternalTypeList = launchExternalTypeList;
    }
}
