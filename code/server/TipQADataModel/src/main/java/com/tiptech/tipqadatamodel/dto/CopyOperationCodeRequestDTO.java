// LINT_TAG 85178BB1799CA364A7C33D5EF06D7D0207931D53B96FB47DF1914F05B4044753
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
}
