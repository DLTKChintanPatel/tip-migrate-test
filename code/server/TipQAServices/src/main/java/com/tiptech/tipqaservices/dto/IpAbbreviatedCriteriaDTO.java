// LINT_TAG 2ADBAF634E171476234C85EE1809BB72D2255F6864050ABCB29ABAB4CDF1CDFA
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
