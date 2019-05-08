// LINT_TAG BFB70CA2711CA7E0B22BC04ACCC64F13596F5AE489AFEEC950ED05DCAA580876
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
        return newPlanNumber;
    }

    public void setNewPlanNumber(Long newPlanNumber) {
        this.newPlanNumber = newPlanNumber;
    }

    public Long getOldPlanNumber() {
        return oldPlanNumber;
    }

    public void setOldPlanNumber(Long oldPlanNumber) {
        this.oldPlanNumber = oldPlanNumber;
    }

    public Long getOldPlanRevision() {
        return oldPlanRevision;
    }

    public void setOldPlanRevision(Long oldPlanRevision) {
        this.oldPlanRevision = oldPlanRevision;
    }

    public void setNewPlanRevision(Long newPlanRevision) {
        this.newPlanRevision = newPlanRevision;
    }

    public void setNewPlanApprovalStatus(String newPlanApprovalStatus) {
        this.newPlanApprovalStatus = newPlanApprovalStatus;
    }

    public Long getNewPlanRevision() {
        return newPlanRevision;
    }

    public String getNewPlanApprovalStatus() {
        return newPlanApprovalStatus;
    }
}
