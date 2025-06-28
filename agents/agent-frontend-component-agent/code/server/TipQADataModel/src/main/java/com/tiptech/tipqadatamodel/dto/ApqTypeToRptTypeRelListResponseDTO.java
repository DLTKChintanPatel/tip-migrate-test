// LINT_TAG 2DB4148E7C2838BD61DC3EC138DB81BF8B9BC29C0D02C4739D1886805DA99224
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ApqTypeRptTypeRel;

import java.util.List;

public class ApqTypeToRptTypeRelListResponseDTO extends BaseDTO{
    private List<ApqTypeRptTypeRel> apqTypeToApqProcessReportList;

    public List<ApqTypeRptTypeRel> getApqTypeToApqProcessReportList() {
        return apqTypeToApqProcessReportList;
    }

    public void setApqTypeToApqProcessReportList(List<ApqTypeRptTypeRel> apqTypeToApqProcessReportList) {
        this.apqTypeToApqProcessReportList = apqTypeToApqProcessReportList;
    }
}
