// LINT_TAG 33F7DC69A3EF5C45739606A28E549FAFED12CB3579E13CBFA8D607D3C742EF33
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
