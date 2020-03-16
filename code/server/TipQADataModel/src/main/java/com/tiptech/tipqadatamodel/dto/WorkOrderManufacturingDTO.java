// LINT_TAG B85A3D2013BD9C7EC8628E3A51BB8F9909CF6290D1C8096B3DD5F0CAC61563C9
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
    private String mrpRouteRev;
    private String message;

    public WorkOrderManufacturingDTO() {
    }

    public WorkOrderManufacturingDTO(String message) {
        this.setMessage(message);
    }

    @Override
    public String toString() {
        return "WorkOrderManufacturingDTO{" + "planNumber=" + getPlanNumber() + ", planRevision=" + getPlanRevision() + ", alternate=" + getAlternate() + ", planApprovalStatus=" + getPlanApprovalStatus() + ", priorPlanOnHold=" + getPriorPlanOnHold() + ", mrpRouteRev=" + getMrpRouteRev() + ", message=" + getMessage() + '}';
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

    public String getMrpRouteRev() {
        return mrpRouteRev;
    }

    public void setMrpRouteRev(String mrpRouteRev) {
        this.mrpRouteRev = mrpRouteRev;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
