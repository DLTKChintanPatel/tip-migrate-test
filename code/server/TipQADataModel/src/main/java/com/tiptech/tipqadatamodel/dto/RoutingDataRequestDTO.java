// LINT_TAG A6A1FA00143D49AC018D4C7704EFFD371DD6906B46BC1F55F7B2261A888604B2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class RoutingDataRequestDTO extends BaseRequestDTO{
    private String routeCode;
    private String alternate;
    private String routingRevision;
    private Long auditTrailRevision;
    private long routeNumber;
    private long routingSequenceId;
    private long planNumber;
    private long planRevision;
    private List<String> launchExternalTypeList;
    private boolean ignoreRouteRev;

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

    public long getRoutingSequenceId() {
        return routingSequenceId;
    }

    public void setRoutingSequenceId(long routingSequenceId) {
        this.routingSequenceId = routingSequenceId;
    }

    public String getAlternate() {
        return alternate;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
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

    public long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(long routeNumber) {
        this.routeNumber = routeNumber;
    }

    public String getRoutingRevision() {
        return routingRevision;
    }

    public void setRoutingRevision(String routingRevision) {
        this.routingRevision = routingRevision;
    }

    public List<String> getLaunchExternalTypeList() {
        return launchExternalTypeList;
    }

    public void setLaunchExternalTypeList(List<String> launchExternalTypeList) {
        this.launchExternalTypeList = launchExternalTypeList;
    }

    public boolean getIgnoreRouteRev() {
        return ignoreRouteRev;
    }

    public void setIgnoreRouteRev(boolean ignoreRouteRev) {
        this.ignoreRouteRev = ignoreRouteRev;
    }
}
