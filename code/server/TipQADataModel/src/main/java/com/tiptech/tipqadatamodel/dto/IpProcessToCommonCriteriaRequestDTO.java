// LINT_TAG 59266063C113D6E8AB5D9B53C1F1ABFAF7539D14F0CB69E6BF9E8C6F899C5F63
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
public class IpProcessToCommonCriteriaRequestDTO{
    private String processCode;
    private String criteriaCode;
    private Long critCodeOrder; //nullable
    private String operationCode; //nullable
    private String businessUnit;
    private String warehouse; //nullable
    private String loginId;
    private boolean rStatus; //nullable
    private boolean isNew; //nullable
    private Long ipProcessToCritPk;
    

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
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

    public Long getIpProcessToCritPk() {
        return ipProcessToCritPk;
    }

    public void setIpProcessToCritPk(Long ipProcessToCritPk) {
        this.ipProcessToCritPk = ipProcessToCritPk;
    }
}
