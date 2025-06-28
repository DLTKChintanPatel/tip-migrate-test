// LINT_TAG 6D45E1494A7BD885166F8EA19C493F79C53450073AA4CF868808DF787084C796
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ChTypeToProcessReportTypeSaveUpdateResponseDTO extends BaseDTO {
    private ChTypeRptTypeRel chTypeRptTypeRel;

    public ChTypeRptTypeRel getChTypeRptTypeRel() {
        return chTypeRptTypeRel;
    }

    public void setChTypeRptTypeRel(ChTypeRptTypeRel chTypeRptTypeRel) {
        this.chTypeRptTypeRel = chTypeRptTypeRel;
    }
}
