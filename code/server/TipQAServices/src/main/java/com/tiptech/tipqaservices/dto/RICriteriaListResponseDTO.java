// LINT_TAG 2D8C32FAB81F58234D784AD2451E89F272B54F1A4471E483230FBC76376FD52A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RICriteriaRecordDTO;
import java.util.List;

public class RICriteriaListResponseDTO extends BaseDTO{
    private List<RICriteriaRecordDTO> riCriteriaRecords;

    public RICriteriaListResponseDTO() {
    }

    public List<RICriteriaRecordDTO> getRiCriteriaRecords() {
        return riCriteriaRecords;
    }

    public void setRiCriteriaRecords(List<RICriteriaRecordDTO> riCriteriaRecords) {
        this.riCriteriaRecords = riCriteriaRecords;
    }

    @Override
    public String toString() {
        return "RICriteriaListResponseDTO{" + "riCriteriaRecords=" + riCriteriaRecords + '}';
    }
    
}
