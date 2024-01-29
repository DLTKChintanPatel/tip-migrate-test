// LINT_TAG 5C660A7FC6787611A3627E962D2B906B730C76598CB3A5CCD7A8D3809F93FE71
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmTypeRptTypeRel;

import java.util.List;

public class CmTypeToRptTypeRelListResponseDTO extends BaseDTO {
    private List<CmTypeRptTypeRel> cmTypeToCmProcessReportList;

    public List<CmTypeRptTypeRel> getCmTypeToCmProcessReportList() {
        return cmTypeToCmProcessReportList;
    }

    public void setCmTypeToCmProcessReportList(List<CmTypeRptTypeRel> cmTypeToCmProcessReportList) {
        this.cmTypeToCmProcessReportList = cmTypeToCmProcessReportList;
    }
}
