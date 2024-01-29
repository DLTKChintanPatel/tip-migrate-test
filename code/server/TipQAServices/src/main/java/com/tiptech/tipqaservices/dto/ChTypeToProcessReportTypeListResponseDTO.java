// LINT_TAG FFA6B5145B99638A71EC63E4D381B04EB30FAEC4A12357E5F87AD42367943527
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class ChTypeToProcessReportTypeListResponseDTO extends BaseDTO {
    List<ChTypeRptTypeRel> chTypeRptTypeRelList;

    public List<ChTypeRptTypeRel> getChTypeRptTypeRelList() {
        return chTypeRptTypeRelList;
    }

    public void setChTypeRptTypeRelList(List<ChTypeRptTypeRel> chTypeRptTypeRelList) {
        this.chTypeRptTypeRelList = chTypeRptTypeRelList;
    }
}
