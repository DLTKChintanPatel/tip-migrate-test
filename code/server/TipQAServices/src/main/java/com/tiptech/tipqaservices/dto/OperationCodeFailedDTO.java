// LINT_TAG 3414A0A0931A2C4987F78439E035B9797422A7C4B5274B1D486C170524CF899F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class OperationCodeFailedDTO {
    private String operationCode;
    private String operationCodeDesc;
    private long stepOrder;
    private String stepOrderDesc;
    List<SerialNumberListDTO> serialList;
    private long stepOrderSub;

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getOperationCodeDesc() {
        return operationCodeDesc;
    }

    public void setOperationCodeDesc(String operationCodeDesc) {
        this.operationCodeDesc = operationCodeDesc;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getStepOrderDesc() {
        return stepOrderDesc;
    }

    public void setStepOrderDesc(String stepOrderDesc) {
        this.stepOrderDesc = stepOrderDesc;
    }

    public List<SerialNumberListDTO> getSerialList() {
        return serialList;
    }

    public void setSerialList(List<SerialNumberListDTO> serialList) {
        this.serialList = serialList;
    }

    public long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }
    
    
}


