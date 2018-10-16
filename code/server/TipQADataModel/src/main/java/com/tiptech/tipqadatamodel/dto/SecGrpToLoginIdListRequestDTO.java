// LINT_TAG 87BF7F738CF7039ECFBA7EEED62A9CD93F9F39C937CA9057075483E010EC8FE4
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
public class SecGrpToLoginIdListRequestDTO extends BaseRequestDTO{
    private String securityGroup;

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }
}
