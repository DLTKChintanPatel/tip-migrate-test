// LINT_TAG F5E39491CA3578D72A73BBD0E418A3F99BEE88EDFAF3C3F2805C85393E400171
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
public class FindFormRouteCodeRequestDTO extends BaseRequestDTO{
    private String routeCode;
    private Long routingNumber;
    private String description;
    private String mrpRevision;
    private String alternate;
    private String hostOrganization;
    private String orgRouteCode;
    private String ncNumber;
    private String routingType;
    private String routingReleased;
    private long routeRev;
    private boolean currentBusinessUnitOnly;
    private Long planNumber;
    private Long planRevision;
    private Long parentPlanNumber;

    public FindFormRouteCodeRequestDTO(){
        this.parentPlanNumber = -1L;
    }

    public long getRouteRev() {
        return routeRev;
    }

    public void setRouteRev(long routeRev) {
        this.routeRev = routeRev;
    }
    
    

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public Long getRoutingNumber() {
        return routingNumber;
    }

    public void setRoutingNumber(Long routingNumber) {
        this.routingNumber = routingNumber;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getMrpRevision() {
        return mrpRevision;
    }

    public void setMrpRevision(String mrpRevision) {
        this.mrpRevision = mrpRevision;
    }

    public String getAlternate() {
        return alternate;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public String getOrgRouteCode() {
        return orgRouteCode;
    }

    public void setOrgRouteCode(String orgRouteCode) {
        this.orgRouteCode = orgRouteCode;
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public String getRoutingType() {
        return routingType;
    }

    public void setRoutingType(String routingType) {
        this.routingType = routingType;
    }

    public String getRoutingReleased() {
        return routingReleased;
    }

    public void setRoutingReleased(String routingReleased) {
        this.routingReleased = routingReleased;
    }

    public boolean isCurrentBusinessUnitOnly() {
        return currentBusinessUnitOnly;
    }

    public void setCurrentBusinessUnitOnly(boolean currentBusinessUnitOnly) {
        this.currentBusinessUnitOnly = currentBusinessUnitOnly;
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

    public Long getParentPlanNumber() {
        return parentPlanNumber;
    }

    public void setParentPlanNumber(Long parentPlanNumber) {
        this.parentPlanNumber = parentPlanNumber;
    }

    @Override
    public String toString() {
        return "FindFormRouteCodeRequestDTO{" + "routeCode=" + routeCode + ", routingNumber=" + routingNumber + ", description=" + description + ", mrpRevision=" + mrpRevision + ", alternate=" + alternate + ", hostOrganization=" + hostOrganization + ", orgRouteCode=" + orgRouteCode + ", ncNumber=" + ncNumber + ", routingType=" + routingType + ", routingReleased=" + routingReleased + ", routeRev=" + routeRev + ", planNumber=" + planNumber + ", planRevision=" + planRevision + '}';
    }

   
}
