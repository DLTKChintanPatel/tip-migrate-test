// LINT_TAG 8FE73910706D74DBAB9550548655B71882A277B778C2F02CD5A48E88A4CF9303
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
    private String appliesToRi;
    private String appliesToIp;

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

    public String getAppliesToRi() {
        return appliesToRi;
    }

    public void setAppliesToRi(String appliesToRi) {
        this.appliesToRi = appliesToRi;
    }

    public String getAppliesToIp() {
        return appliesToIp;
    }

    public void setAppliesToIp(String appliesToIp) {
        this.appliesToIp = appliesToIp;
    }
    
    
}
