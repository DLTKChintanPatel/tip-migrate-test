// LINT_TAG 4140D2A7BB267E0946447BAAD307332D430456FC2CCF511D989D32196598439A
package com.tiptech.tipqaservices.dto;
import com.tiptech.tipqadatamodel.dto.IpCriteriaSubReportDTO;

import java.util.List;

public class IpAbbreviatedCriteriaDTO {
    private String classification;
    private List<IpCriteriaSubReportDTO> inspectionCriteriaDTO;

    public String getClassification() {
        return classification;
    }

    public void setClassification(String classification) {
        this.classification = classification;
    }

    public List<IpCriteriaSubReportDTO> getInspectionCriteriaDTO() {
        return inspectionCriteriaDTO;
    }

    public void setInspectionCriteriaDTO(List<IpCriteriaSubReportDTO> inspectionCriteriaDTO) {
        this.inspectionCriteriaDTO = inspectionCriteriaDTO;
    }
}
