// LINT_TAG 36EDCF8F91BD5BACB8C7E050BCA85A653E401546E3646B17CB4A1B69037E4C5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SfeBatchRecords;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class GetSfeBatchRecordsByPksResponseDTO extends BaseDTO {
    List<SfeBatchRecords> batchRecords;

    public List<SfeBatchRecords> getBatchRecords() {
        return batchRecords;
    }

    public void setBatchRecords(List<SfeBatchRecords> batchRecords) {
        this.batchRecords = batchRecords;
    }

}
