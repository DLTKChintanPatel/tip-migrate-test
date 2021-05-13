// LINT_TAG DA02C7DEBF36B13EE6D514E15B7A8835A4138125EC53C305AEDA9EF0620C95C5
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.FmeTypeRptTypeRel;

import java.util.List;

public class FmeProcessReportTypeRelListResponseDTO extends BaseDTO {
    private List<FmeTypeRptTypeRel> fmeTypeReportTypeRelList;

    public List<FmeTypeRptTypeRel> getFmeTypeReportTypeRelList() {
        return fmeTypeReportTypeRelList;
    }

    public void setFmeTypeReportTypeRelList(List<FmeTypeRptTypeRel> fmeTypeReportTypeRelList) {
        this.fmeTypeReportTypeRelList = fmeTypeReportTypeRelList;
    }
}
