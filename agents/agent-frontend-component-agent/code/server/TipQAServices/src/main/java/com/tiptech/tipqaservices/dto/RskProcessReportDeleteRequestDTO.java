// LINT_TAG B08B44A62819B6B41739046AC3ED8310514A6D2062AEF903DFA960186B50AF11
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RskProcessReportDeleteRequestDTO extends BaseRequestDTO {

    private String rskRptType;

    public String getRskRptType() {
        return rskRptType;
    }

    public void setRskRptType(String rskRptType) {
        this.rskRptType = rskRptType;
    }
}
