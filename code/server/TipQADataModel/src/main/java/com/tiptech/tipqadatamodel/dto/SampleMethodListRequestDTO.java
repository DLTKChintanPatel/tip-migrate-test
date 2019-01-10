// LINT_TAG 60A1DC3F3C6E674837CB4EC4C86BDFD8FF8A46997A6454918DE4F994C75E2C6A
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
public class SampleMethodListRequestDTO extends BaseRequestDTO {
    private String planCode;
    private String planName;
    private Long planOrder;

    public String getPlanCode() {
        return planCode;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
    }

    public String getPlanName() {
        return planName;
    }

    public void setPlanName(String planName) {
        this.planName = planName;
    }

    public Long getPlanOrder() {
        return planOrder;
    }

    public void setPlanOrder(Long planOrder) {
        this.planOrder = planOrder;
    }
    
}
