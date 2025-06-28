// LINT_TAG 6E1A06195187FB5916B497B34F5CFFC01F394E1D8FC62A46152D26A91DA51811
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class GetSfeBatchesByPksRequestDTO extends BaseRequestDTO {
    List<Long> batchRecordPks;

    public List<Long> getBatchRecordPks() {
        return batchRecordPks;
    }

    public void setBatchRecordPks(List<Long> batchRecordPks) {
        this.batchRecordPks = batchRecordPks;
    }
}
