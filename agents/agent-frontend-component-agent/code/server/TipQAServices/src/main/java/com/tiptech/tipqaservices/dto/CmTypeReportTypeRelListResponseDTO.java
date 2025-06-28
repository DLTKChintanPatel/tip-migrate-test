// LINT_TAG 2DBAD041BD316ACBD5CCC707741E9296CA9071FF9A747EDAA8EBF77FD502883B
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
