// LINT_TAG 2F6A58F3D1712C328B3F080ED9F3C198E26AD700A2B4C3CF8C7571B2CB1C0EA2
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
