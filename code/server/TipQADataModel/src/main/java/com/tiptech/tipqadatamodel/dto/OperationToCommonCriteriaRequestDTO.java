// LINT_TAG FA48784EEF2309261CA1C84F1BE6039BCF8B083D1FF6E1C90829F3131E821BF0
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
public class OperationToCommonCriteriaRequestDTO extends BaseRequestDTO{
    private long ipOperationToCritPk;
    private String operationCode;
    private String criteriaCode;
    private Long critCodeOrder; //nullable
    private String businessUnit;
    private String warehouse; //nullable
    private String loginId;
    private boolean rStatus; //nullable
    private boolean isNew; //nullable
    private String originatingBusinessUnit;

    public String getOriginatingBusinessUnit() {
        return originatingBusinessUnit;
    }

    public void setOriginatingBusinessUnit(String originatingBusinessUnit) {
        this.originatingBusinessUnit = originatingBusinessUnit;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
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

    public long getIpOperationToCritPk() {
        return ipOperationToCritPk;
    }

    public void setIpOperationToCritPk(long ipOperationToCritPk) {
        this.ipOperationToCritPk = ipOperationToCritPk;
    }
}
