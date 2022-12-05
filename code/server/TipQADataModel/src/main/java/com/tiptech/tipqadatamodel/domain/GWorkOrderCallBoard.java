// LINT_TAG 6497DD616D0225FEA19D63A6B56821715015FC68439FF856ED1D19E366E9D3E
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class GWorkOrderCallBoard extends DomainBase {


     private long gWorkOrderCallBoardPk;
     private String workOrder;
     private String approvalGroup;
     private Date dateAdded;
     private String businessUnit;
     private String rStatus;
     private long stepOrder;
     private long stepOrderSub;

    public GWorkOrderCallBoard() {
    }

    public GWorkOrderCallBoard(String workOrder, String approvalGroup, Date dateAdded, String businessUnit,
                               long stepOrder, long stepOrderSub) {
        this.workOrder = workOrder;
        this.approvalGroup = approvalGroup;
        this.businessUnit = businessUnit;
        this.dateAdded = dateAdded;
        this.rStatus = "A";
        this.stepOrder = stepOrder;
        this.stepOrderSub = stepOrderSub;
    }

    public long getgWorkOrderCallBoardPk() {
        return gWorkOrderCallBoardPk;
    }

    public void setgWorkOrderCallBoardPk(long gWorkOrderCallBoardPk) {
        this.gWorkOrderCallBoardPk = gWorkOrderCallBoardPk;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public Date getDateAdded() {
        return dateAdded;
    }

    public void setDateAdded(Date dateAdded) {
        this.dateAdded = dateAdded;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }
}


