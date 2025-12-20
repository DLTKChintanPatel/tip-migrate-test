// LINT_TAG A3E0E805B0110052996C5AF21D5D51C2FC78682A5398100D10128B7F666B0A6B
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
    private String routingRevision;
    private String alternate;
    private String hostOrganization;
    private String orgRouteCode;
    private String ncNumber;
    private String routingType;
    private String routingReleased;
    private long auditTrailRevision;
    private boolean currentBusinessUnitOnly;
    private Long planNumber;
    private Long planRevision;
    private Long parentPlanNumber;
    private String partNumber;
    private String partRevision;
    private String planApprovalStatus;
    private String hostManaged;
    
    public FindFormRouteCodeRequestDTO(){
        this.parentPlanNumber = -1L;
    }

    public long getAuditTrailRevision() {
        return auditTrailRevision;
    }

    public void setAuditTrailRevision(long auditTrailRevision) {
        this.auditTrailRevision = auditTrailRevision;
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
        this.planNumber = (planNumber != null ? planNumber : 0L);
    }

    public Long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = (planRevision != null ? planRevision : 0L);
    }

    public Long getParentPlanNumber() {
        return (parentPlanNumber != null ? parentPlanNumber : 0L);
    }

    public void setParentPlanNumber(Long parentPlanNumber) {
        this.parentPlanNumber = (parentPlanNumber != null ? parentPlanNumber : 0L);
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

    public String getPlanApprovalStatus() {
        return planApprovalStatus;
    }

    public void setPlanApprovalStatus(String planApprovalStatus) {
        this.planApprovalStatus = planApprovalStatus;
    }

    public String getHostManaged() {
        return hostManaged;
    }

    public void setHostManaged(String hostManaged) {
        this.hostManaged = hostManaged;
    }

    @Override
    public String toString() {
        return "FindFormRouteCodeRequestDTO{" + "routeCode=" + routeCode + ", routingNumber=" + routingNumber + ", description=" + description + ", routingRevision=" + routingRevision + ", alternate=" + alternate + ", hostOrganization=" + hostOrganization + ", orgRouteCode=" + orgRouteCode + ", ncNumber=" + ncNumber + ", routingType=" + routingType + ", routingReleased=" + routingReleased + ", auditTrailRevision=" + auditTrailRevision + ", planNumber=" + planNumber + ", planRevision=" + planRevision + ", planApprovalStatus=" + planApprovalStatus +'}';
    }

   
}
