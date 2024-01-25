// LINT_TAG 8B441B932105C92637834ED03075955B9EAF1BC1FDE639043B5C31FBE58E86A9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RskTypeRelProcessReportTypeDeleteRequestDTO extends BaseRequestDTO {
    private RskTypeRptTypeRel rskTypeRptTypeRel;


    public RskTypeRptTypeRel getRskTypeRptTypeRel() {
        return rskTypeRptTypeRel;
    }

    public void setRskTypeRptTypeRel(RskTypeRptTypeRel rskTypeRptTypeRel) {
        this.rskTypeRptTypeRel = rskTypeRptTypeRel;
    }
}
