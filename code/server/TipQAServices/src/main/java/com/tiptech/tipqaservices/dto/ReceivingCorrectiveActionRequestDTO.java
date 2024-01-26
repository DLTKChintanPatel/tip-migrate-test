package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.enums.RecordStatus;

public class ReceivingCorrectiveActionRequestDTO extends UserLoginResponseDTO {
    RecordStatus recordStatus;

    public RecordStatus getRecordStatus() {
        return recordStatus;
    }

    public void setRecordStatus(RecordStatus recordStatus) {
        this.recordStatus = recordStatus;
    }
    
}
