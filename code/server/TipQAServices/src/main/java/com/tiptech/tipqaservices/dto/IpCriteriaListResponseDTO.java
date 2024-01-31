// LINT_TAG A6874BD52313C906337FCFCB005F3817A8D2DC5B178EA0F0C839B1705F3A7B00
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class IpCriteriaListResponseDTO extends BaseDTO {
    private InspectionSaveCritDTO inspectionCriteria;

    public InspectionSaveCritDTO getInspectionCriteria() {
        return inspectionCriteria;
    }

    public void setInspectionCriteria(InspectionSaveCritDTO inspectionCriteria) {
        this.inspectionCriteria = inspectionCriteria;
    }
}
