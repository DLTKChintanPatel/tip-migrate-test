// LINT_TAG 8B05DC62BE26132092A3FAA52000EF3DA591073BCF2ED035E337466E7601697B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RICriteriaRecordDTO;
import java.util.List;

public class RICriteriaListResponseDTO extends BaseDTO{
    private List<RICriteriaRecordDTO> riCriteriaRecords;
    private String sourceInspection;

    public RICriteriaListResponseDTO() {
    }

    public List<RICriteriaRecordDTO> getRiCriteriaRecords() {
        return riCriteriaRecords;
    }

    public void setRiCriteriaRecords(List<RICriteriaRecordDTO> riCriteriaRecords) {
        this.riCriteriaRecords = riCriteriaRecords;
    }

    public String getSourceInspection() {
        return sourceInspection;
    }

    public void setSourceInspection(String sourceInspection) {
        this.sourceInspection = sourceInspection;
    }

    @Override
    public String toString() {
        return "RICriteriaListResponseDTO{" + "riCriteriaRecords=" + riCriteriaRecords + '}';
    }
    
}
