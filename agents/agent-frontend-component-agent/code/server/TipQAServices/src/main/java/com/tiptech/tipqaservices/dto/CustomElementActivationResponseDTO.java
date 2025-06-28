// LINT_TAG 6C57F51807A5011156BE758C767C3DE8D558C9CB53C5F6C4063231683F01155D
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

    @Override
    public String toString() {
        return "CustomElementActivationResponseDTO{" + "success=" + success + ", customRecordDetail=" + customRecordDetail + ", operationUpdated=" + operationUpdated + ", operationRecord=" + operationRecord + '}';
    }
    
    
}
