// LINT_TAG 8B441B932105C92637834ED03075955B9EAF1BC1FDE639043B5C31FBE58E86A9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToProcessReportTypeDeleteRequestDTO extends BaseRequestDTO {
    private ChTypeRptTypeRel chTypeRptTypeRel;

    public ChTypeRptTypeRel getChTypeRptTypeRel() {
        return chTypeRptTypeRel;
    }

    public void setChTypeRptTypeRel(ChTypeRptTypeRel chTypeRptTypeRel) {
        this.chTypeRptTypeRel = chTypeRptTypeRel;
    }
}
