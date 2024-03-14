package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.enums.RecordStatus;

public class ReceivingInspectionRequestDTO extends UserLoginResponseDTO {
    RecordStatus recordStatus;
    String activateSupplierBySiteCode;

    public RecordStatus getRecordStatus() {
        return recordStatus;
    }

    public void setRecordStatus(RecordStatus recordStatus) {
        this.recordStatus = recordStatus;
    }
    
    public String getActivateSupplierBySiteCode() {
        return activateSupplierBySiteCode;
    }

    public void setActivateSupplierBySiteCode(String activateSupplierBySiteCode) {
        this.activateSupplierBySiteCode = activateSupplierBySiteCode;
    }
}
