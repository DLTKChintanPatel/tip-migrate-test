// LINT_TAG 87CF5CE3181799D1479F115F200CB05E7B21B3327C54E48DF69469429CF15549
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
