// LINT_TAG 6497DD616D0225FEA19D63A6B56821715015FC68439FF856ED1D19E366E9D3E
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_WORK_ORDER_CALL_BOARD")
public class GWorkOrderCallBoard extends DomainBase {


     @Id
     @GeneratedValue(strategy = GenerationType.AUTO)
     @Column(name = "G_WORK_ORDER_CALL_BOARD_PK")
     private long gWorkOrderCallBoardPk;
     @Column(name = "WORK_ORDER", nullable = false, length = 50)
     private String workOrder;
     @Column(name = "APPROVAL_GROUP", nullable = false, length = 8)
     private String approvalGroup;
     @Column(name = "DATE_ADDED", nullable = false, length = 7)
     private Date dateAdded;
     @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
     private String businessUnit;
     @Column(name = "R_STATUS", nullable = false, length = 1)
     private String rStatus;
     @Column(name = "STEP_ORDER", nullable = false)
     private long stepOrder;
     @Column(name = "STEP_ORDER_SUB", nullable = false)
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

