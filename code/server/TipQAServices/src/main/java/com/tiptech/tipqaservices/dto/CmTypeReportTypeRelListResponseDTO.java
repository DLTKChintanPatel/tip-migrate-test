// LINT_TAG 50D54C739ACA079943B04B68CEF632160C111B058A2D0F4E16A46CECFC539D32
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CmTypeReportTypeRelListResponseDTO extends BaseDTO {
    private List<CmTypeRptTypeRel> cmTypeReportTypeRelList;

    public List<CmTypeRptTypeRel> getCmTypeReportTypeRelList() {
        return cmTypeReportTypeRelList;
    }

    public void setCmTypeReportTypeRelList(List<CmTypeRptTypeRel> cmTypeReportTypeRelList) {
        this.cmTypeReportTypeRelList = cmTypeReportTypeRelList;
    }
}
