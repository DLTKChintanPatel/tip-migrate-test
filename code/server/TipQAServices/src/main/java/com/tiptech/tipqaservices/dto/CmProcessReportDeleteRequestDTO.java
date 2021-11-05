// LINT_TAG 4F5F2858B1C09FB110CA72D13E972FE201719B8EED91635764CA99B1D41738F3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CmProcessReportDeleteRequestDTO extends BaseRequestDTO {

    private String cmRptType;

    public String getCmRptType() {
        return cmRptType;
    }

    public void setCmRptType(String cmRptType) {
        this.cmRptType = cmRptType;
    }
}
