// LINT_TAG ED550E38A7FC4822EAD2BE9F91E61E6E78DE0E74073E8B9755394435A440C0F6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Dhaivat
 */
public class CopyOperationCodeRequestDTO {
    private String businessUnit;
    private String oldOperationCode;
    private String newOperationCode;
    private String newOperationCodeDesc;
    private Long newPlanNumber;
    private Long newPlanRevision;
    private String newPlanApprovalStatus;
    private Long oldPlanNumber;
    private Long oldPlanRevision;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOldOperationCode() {
        return oldOperationCode;
    }

    public void setOldOperationCode(String oldOperationCode) {
        this.oldOperationCode = oldOperationCode;
    }

    public String getNewOperationCode() {
        return newOperationCode;
    }

    public void setNewOperationCode(String newOperationCode) {
        this.newOperationCode = newOperationCode;
    }

    public String getNewOperationCodeDesc() {
        return newOperationCodeDesc;
    }

    public void setNewOperationCodeDesc(String newOperationCodeDesc) {
        this.newOperationCodeDesc = newOperationCodeDesc;
    }

    public Long getNewPlanNumber() {
        return (newPlanNumber != null ? newPlanNumber : 0L);
    }

    public void setNewPlanNumber(Long newPlanNumber) {
        this.newPlanNumber = (newPlanNumber != null ? newPlanNumber : 0L);
    }

    public Long getOldPlanNumber() {
        return (oldPlanNumber != null ? oldPlanNumber : 0L);
    }

    public void setOldPlanNumber(Long oldPlanNumber) {
        this.oldPlanNumber = (oldPlanNumber != null ? oldPlanNumber : 0L);
    }

    public Long getOldPlanRevision() {
        return (oldPlanRevision != null ? oldPlanRevision : 0L);
    }

    public void setOldPlanRevision(Long oldPlanRevision) {
        this.oldPlanRevision = (oldPlanRevision != null ? oldPlanRevision : 0L);
    }

    public void setNewPlanRevision(Long newPlanRevision) {
        this.newPlanRevision = (newPlanRevision != null ? newPlanRevision : 0L);
    }

    public void setNewPlanApprovalStatus(String newPlanApprovalStatus) {
        this.newPlanApprovalStatus = newPlanApprovalStatus;
    }

    public Long getNewPlanRevision() {
        return (newPlanRevision != null ? newPlanRevision : 0L);
    }

    public String getNewPlanApprovalStatus() {
        return newPlanApprovalStatus;
    }
}
