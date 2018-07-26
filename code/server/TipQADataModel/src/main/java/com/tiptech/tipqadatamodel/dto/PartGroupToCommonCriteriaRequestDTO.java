// LINT_TAG BE681C8133C117AB2C96CFF9DDDE01EA80645FEC7D9304A539085CF110325EA5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author aef
 */
public class PartGroupToCommonCriteriaRequestDTO extends BaseDTO{
    private String partGroup;
    private String criteriaCode;
    private Long critCodeOrder; //nullable
    private String operationCode; //nullable
    private String businessUnit;
    private String warehouse; //nullable
    private String loginId;
    private boolean rStatus; //nullable
    private boolean isNew; //nullable

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getCriteriaCode() {
        return criteriaCode;
    }

    public void setCriteriaCode(String criteriaCode) {
        this.criteriaCode = criteriaCode;
    }

    public Long getCritCodeOrder() {
        return critCodeOrder;
    }

    public void setCritCodeOrder(Long critCodeOrder) {
        this.critCodeOrder = critCodeOrder;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public boolean isrStatus() {
        return rStatus;
    }

    public void setrStatus(boolean rStatus) {
        this.rStatus = rStatus;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }       
}
