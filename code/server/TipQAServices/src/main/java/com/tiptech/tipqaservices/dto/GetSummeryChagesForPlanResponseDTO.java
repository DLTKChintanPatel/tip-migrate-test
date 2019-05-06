// LINT_TAG 4E2B36CB0B58C5AA4CCB78C19FB3DA8F64EDDE898B490ADA7652A2E7FC402F1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GManufacturingChangeRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class GetSummeryChagesForPlanResponseDTO extends BaseDTO{
    private List<GManufacturingChangeRecord> summeryChanges;

    public void setSummeryChanges(List<GManufacturingChangeRecord> summeryChanges) {
        this.summeryChanges = summeryChanges;
    }

    public List<GManufacturingChangeRecord> getSummeryChanges() {
        return summeryChanges;
    }
}
