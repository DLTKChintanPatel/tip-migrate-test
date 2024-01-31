// LINT_TAG 7F8C89526D36E2C69542AE07C2EC18C07BA77062E5268D826FEF5BCB7837DD70
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.FmeTypeRptTypeRel;

import java.util.List;

public class FmeTypeToRptTypeRelListResponseDTO extends BaseDTO{
    private List<FmeTypeRptTypeRel> fmeTypeToFmeProcessReportList;

    public List<FmeTypeRptTypeRel> getFmeTypeToFmeProcessReportList() {
        return fmeTypeToFmeProcessReportList;
    }

    public void setFmeTypeToFmeProcessReportList(List<FmeTypeRptTypeRel> fmeTypeToFmeProcessReportList) {
        this.fmeTypeToFmeProcessReportList = fmeTypeToFmeProcessReportList;
    }
}
