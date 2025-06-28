// LINT_TAG 4EF7BFF61FE1EDA16511CE5B2990ABA8E7C9D972DCAA1DF55D7A614CC4C1DF97
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeProcessCdRelDTO;

/**
 *
 * @author selva
 */
public class RskTypeRelProcessUpdateSaveResponseDTO extends BaseDTO {

    private RskTypeRptTypeRel rskTypeProcessReportRelList;

    public RskTypeRptTypeRel getRskTypeProcessReportRelList() {
        return rskTypeProcessReportRelList;
    }

    public void setRskTypeProcessReportRelList(RskTypeRptTypeRel rskTypeProcessReportRelList) {
        this.rskTypeProcessReportRelList = rskTypeProcessReportRelList;
    }

    @Override
    public String toString() {
        return "RskTypeRelProcessUpdateSaveResponseDTO{" + "rskTypeProcessReportRelList=" + rskTypeProcessReportRelList + '}';
    }

}
