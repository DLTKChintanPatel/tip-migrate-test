// LINT_TAG 430A3A7E587BB90E02023204C90C9820FD52C3B187C59EBD3D326CABFC75037
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionRecordDTO;
import java.util.List;

public class RIListResponseDTO extends BaseDTO{
    private List<ReceivingInspectionRecordDTO> riRecords;

    public RIListResponseDTO() {
    }

    public List<ReceivingInspectionRecordDTO> getRiRecords() {
        return riRecords;
    }

    public void setRiRecords(List<ReceivingInspectionRecordDTO> riRecords) {
        this.riRecords = riRecords;
    }
    
}
