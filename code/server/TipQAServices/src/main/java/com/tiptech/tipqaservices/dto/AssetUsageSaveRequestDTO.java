/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author mob
 */
public class AssetUsageSaveRequestDTO extends BaseRequestDTO {
    
    private String workOrder;
    private String operationCode;
    private int stepOrder;
    private int subStepOrder;
    private String toolNum;
    private int ipSN;
    private String critCode;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public int getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(int stepOrder) {
        this.stepOrder = stepOrder;
    }

    public int getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(int subStepOrder) {
        this.subStepOrder = subStepOrder;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public int getIpSN() {
        return ipSN;
    }

    public void setIpSN(int ipSN) {
        this.ipSN = ipSN;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

}
