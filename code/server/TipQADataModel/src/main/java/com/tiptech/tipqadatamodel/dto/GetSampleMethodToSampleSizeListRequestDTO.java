// LINT_TAG CE9363E7D4A870CCBC93A4104DA6B7E1B1CD3450E8EDF78A8856B71675BF221E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class GetSampleMethodToSampleSizeListRequestDTO extends BaseRequestDTO {
    
    private String planCode;

    public String getPlanCode() {
        return planCode;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
    }
}
