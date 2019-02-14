// LINT_TAG 2E6C2D482B2B621348ED07FA3F6B1BCB37DC3F12862ACC2A02AAD862391426DA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToProcessReportTypeSaveUpdateRequestDTO extends BaseRequestDTO {
    private ChTypeRptTypeRel chTypeRptTypeRel;

    public ChTypeRptTypeRel getChTypeRptTypeRel() {
        return chTypeRptTypeRel;
    }

    public void setChTypeRptTypeRel(ChTypeRptTypeRel chTypeRptTypeRel) {
        this.chTypeRptTypeRel = chTypeRptTypeRel;
    }
}
