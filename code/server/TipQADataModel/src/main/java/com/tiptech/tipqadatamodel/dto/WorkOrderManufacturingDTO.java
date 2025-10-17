// LINT_TAG DBA2576D569E031B1CDBCE0BFADEE1C0011B2DBAC79C52D093A6F0E63A7C99E5
package com.tiptech.tipqadatamodel.dto;


/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

public class WorkOrderManufacturingDTO {
    private long planNumber;
    private long planRevision;
    private String alternate;
    private String planApprovalStatus;
    private String priorPlanOnHold;
    // private String mrpRouteRev;
    private String routingRevision;  // TFS-2506375: Renamed from mrpRouteRev
    private String message;

    public WorkOrderManufacturingDTO() {
    }

    public WorkOrderManufacturingDTO(String message) {
        this.setMessage(message);
    }

    @Override
    public String toString() {
        // return "WorkOrderManufacturingDTO{" + "planNumber=" + getPlanNumber() + ", planRevision=" + getPlanRevision() + ", alternate=" + getAlternate() + ", planApprovalStatus=" + getPlanApprovalStatus() + ", priorPlanOnHold=" + getPriorPlanOnHold() + ", mrpRouteRev=" + getMrpRouteRev() + ", message=" + getMessage() + '}';
        return "WorkOrderManufacturingDTO{" + "planNumber=" + getPlanNumber() + ", planRevision=" + getPlanRevision() + ", alternate=" + getAlternate() + ", planApprovalStatus=" + getPlanApprovalStatus() + ", priorPlanOnHold=" + getPriorPlanOnHold() + ", routingRevision=" + getRoutingRevision() + ", message=" + getMessage() + '}';  // TFS-2506375: Updated field name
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

    public String getAlternate() {
        return alternate;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
    }

    public String getPlanApprovalStatus() {
        return planApprovalStatus;
    }

    public void setPlanApprovalStatus(String planApprovalStatus) {
        this.planApprovalStatus = planApprovalStatus;
    }

    public String getPriorPlanOnHold() {
        return priorPlanOnHold;
    }

    public void setPriorPlanOnHold(String priorPlanOnHold) {
        this.priorPlanOnHold = priorPlanOnHold;
    }

    // public String getMrpRouteRev() {
    //     return mrpRouteRev;
    // }

    // public void setMrpRouteRev(String mrpRouteRev) {
    //     this.mrpRouteRev = mrpRouteRev;
    // }

    // TFS-2506375: Renamed from getMrpRouteRev/setMrpRouteRev
    public String getRoutingRevision() {
        return routingRevision;
    }

    public void setRoutingRevision(String routingRevision) {
        this.routingRevision = routingRevision;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
