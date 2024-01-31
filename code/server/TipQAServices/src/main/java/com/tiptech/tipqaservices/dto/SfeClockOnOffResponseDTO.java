// LINT_TAG 23F69BA0460A00C020E0EA064DD17F3472D9D1ED1DD08AB137103E9AF68242DC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SfeClock;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class SfeClockOnOffResponseDTO extends BaseDTO {
    
    private boolean success;
    private String clockedOnOperation;
    private String clockedOnOperationStatus;
    private boolean clockedOnOperationStatusChanged;
    private String clockedOnOperationWorkOrder;
    private SfeClock updatedSfeClockData;
    
    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public String getClockedOnOperation() {
        return clockedOnOperation;
    }

    public void setClockedOnOperation(String clockedOnOperation) {
        this.clockedOnOperation = clockedOnOperation;
    }

    public String getClockedOnOperationStatus() {
        return clockedOnOperationStatus;
    }

    public void setClockedOnOperationStatus(String clockedOnOperationStatus) {
        this.clockedOnOperationStatus = clockedOnOperationStatus;
    }

    public boolean isClockedOnOperationStatusChanged() {
        return clockedOnOperationStatusChanged;
    }

    public void setClockedOnOperationStatusChanged(boolean clockedOnOperationStatusChanged) {
        this.clockedOnOperationStatusChanged = clockedOnOperationStatusChanged;
    }

    public String getClockedOnOperationWorkOrder() {
        return clockedOnOperationWorkOrder;
    }

    public void setClockedOnOperationWorkOrder(String clockedOnOperationWorkOrder) {
        this.clockedOnOperationWorkOrder = clockedOnOperationWorkOrder;
    }

    public SfeClock getUpdatedSfeClockData() {
        return updatedSfeClockData;
    }

    public void setUpdatedSfeClockData(SfeClock updatedSfeClockData) {
        this.updatedSfeClockData = updatedSfeClockData;
    }
}
