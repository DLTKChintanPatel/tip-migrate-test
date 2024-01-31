// LINT_TAG 11492E95B103CF85B555E3D17C2543565B05A4D2ED07C9D5BF8132E86DC9F93C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GManufacturingPlanAudit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class ManufacturingPlanAuditTrailResponseDTO extends BaseDTO{
    private List<GManufacturingPlanAudit> manufacturingPlanAudits;

    public List<GManufacturingPlanAudit> getManufacturingPlanAudits() {
        return manufacturingPlanAudits;
    }

    public void setManufacturingPlanAudits(List<GManufacturingPlanAudit> manufacturingPlanAudits) {
        this.manufacturingPlanAudits = manufacturingPlanAudits;
    }
}
