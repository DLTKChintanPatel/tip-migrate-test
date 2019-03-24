// LINT_TAG 4D4FDE1E58317BF7E392DE81CB7C3472FFC7575B102FB590D19DC1C65EC1DA09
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

    @Override
    public String toString() {
        return "FindFormRouteCodeRequestDTO{" + "routeCode=" + routeCode + ", routingNumber=" + routingNumber + ", description=" + description + ", mrpRevision=" + mrpRevision + ", alternate=" + alternate + ", hostOrganization=" + hostOrganization + ", orgRouteCode=" + orgRouteCode + ", ncNumber=" + ncNumber + ", routingType=" + routingType + ", routingReleased=" + routingReleased + ", routeRev=" + routeRev + '}';
    }

   
}
