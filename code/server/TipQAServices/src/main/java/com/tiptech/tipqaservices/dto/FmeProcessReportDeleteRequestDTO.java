// LINT_TAG CDB5821ADBFFAA44E9341FBDCFB8A4DA0BD37375D8B4C858CFC1247D0C766A56
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class FmeProcessReportDeleteRequestDTO extends BaseRequestDTO {

    private String fmeRptType;

    public String getFmeRptType() {
        return fmeRptType;
    }

    public void setFmeRptType(String fmeRptType) {
        this.fmeRptType = fmeRptType;
    }
}
