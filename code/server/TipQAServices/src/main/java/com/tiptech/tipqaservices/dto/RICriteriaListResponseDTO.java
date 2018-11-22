// LINT_TAG C8E824A47C4A8E6ED70CD34DB22A8BA1FDAE5103B3466B4D3CA3AC44E0912118
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RICriteriaRecordDTO;
import java.util.List;

public class RICriteriaListResponseDTO extends BaseDTO {
    private List<RICriteriaRecordDTO> riCriteriaRecords;

    public RICriteriaListResponseDTO() {
    }

    public List<RICriteriaRecordDTO> getRiCriteriaRecords() {
        return riCriteriaRecords;
    }

    public void setRiCriteriaRecords(List<RICriteriaRecordDTO> riCriteriaRecords) {
        this.riCriteriaRecords = riCriteriaRecords;
    }
}
