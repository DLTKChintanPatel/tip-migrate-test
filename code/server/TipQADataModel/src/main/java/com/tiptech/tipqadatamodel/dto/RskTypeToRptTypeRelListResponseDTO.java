// LINT_TAG 2DB4148E7C2838BD61DC3EC138DB81BF8B9BC29C0D02C4739D1886805DA99224
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ApqTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;

import java.util.List;

public class RskTypeToRptTypeRelListResponseDTO extends BaseDTO{
    private List<RskTypeRptTypeRel> rskTypeToRskProcessReportList;

    public List<RskTypeRptTypeRel> getRskTypeToRskProcessReportList() {
        return rskTypeToRskProcessReportList;
    }

    public void setRskTypeToRskProcessReportList(List<RskTypeRptTypeRel> rskTypeToRskProcessReportList) {
        this.rskTypeToRskProcessReportList = rskTypeToRskProcessReportList;
    }
}
