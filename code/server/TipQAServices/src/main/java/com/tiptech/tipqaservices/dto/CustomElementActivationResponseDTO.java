// LINT_TAG E3742E7D352DD58DCDFBB9A947EE80E37C3C7BF0FB6C64872A42527CC0C9FA1F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class CustomElementActivationResponseDTO extends  BaseDTO{
    
    private boolean success;
    private GUiCustomRecords customRecordDetail;
    private boolean operationUpdated;
    private GOperation operationRecord;

    public GUiCustomRecords getCustomRecordDetail() {
        return customRecordDetail;
    }

    public void setCustomRecordDetail(GUiCustomRecords customRecordDetail) {
        this.customRecordDetail = customRecordDetail;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public boolean isOperationUpdated() {
        return operationUpdated;
    }

    public void setOperationUpdated(boolean operationUpdated) {
        this.operationUpdated = operationUpdated;
    }

    public GOperation getOperationRecord() {
        return operationRecord;
    }

    public void setOperationRecord(GOperation operationRecord) {
        this.operationRecord = operationRecord;
    }
    
}
